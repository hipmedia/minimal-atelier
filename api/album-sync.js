import { Redis } from "@upstash/redis";
import crypto from "node:crypto";

const redis = Redis.fromEnv();

function getSecretSalt() {
    return process.env.SESSION_SECRET || "minimal-atelier-default-salt-2026";
}

function hashPassword(password, salt) {
    return crypto.pbkdf2Sync(password, salt, 10000, 32, "sha256").toString("hex");
}

function signSessionToken(userPayload) {
    const dataB64 = Buffer.from(JSON.stringify(userPayload)).toString("base64url");
    const sig = crypto.createHmac("sha256", getSecretSalt()).update(dataB64).digest("base64url");
    return `${dataB64}.${sig}`;
}

function verifySessionToken(token) {
    if (!token || typeof token !== "string" || !token.includes(".")) return null;
    const [dataB64, sig] = token.split(".");
    const expectedSig = crypto.createHmac("sha256", getSecretSalt()).update(dataB64).digest("base64url");
    if (sig !== expectedSig) return null;
    try {
        const parsed = JSON.parse(Buffer.from(dataB64, "base64url").toString("utf8"));
        if (parsed.exp && Date.now() > parsed.exp) return null;
        return parsed;
    } catch {
        return null;
    }
}

function sanitizeAlbumId(rawId) {
    if (!rawId) return "";
    return String(rawId).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24);
}

export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-session-token");

    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }

    const action = String(req.query.action || "");
    const sessionToken = String(req.headers["x-session-token"] || "");
    const currentUser = verifySessionToken(sessionToken);
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});

    try {
        // ============================================================
        // 1. AUTH ENDPOINTS
        // ============================================================
        if (action === "auth-config") {
            return res.status(200).json({
                googleClientId: process.env.GOOGLE_CLIENT_ID || "392763625793-ag8sj62h7uiqm943pld5ecf4br5017ea.apps.googleusercontent.com",
                user: currentUser
            });
        }

        if (req.method === "POST" && action === "google-login") {
            const { credential } = body;
            if (!credential) return res.status(400).json({ error: "Thiếu mã xác thực Google." });

            const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
            const payload = await verifyRes.json();
            if (!verifyRes.ok || !payload.email) {
                return res.status(401).json({ error: "Token Google không hợp lệ hoặc đã hết hạn." });
            }

            const emailKey = payload.email.toLowerCase().trim();
            let userRecord = await redis.get(`user:${emailKey}`);
            if (!userRecord) {
                userRecord = {
                    email: emailKey,
                    name: payload.name || emailKey.split("@")[0],
                    picture: payload.picture || "",
                    provider: "google",
                    createdAt: new Date().toISOString()
                };
                await redis.set(`user:${emailKey}`, userRecord);
            }

            const sessionUser = {
                email: userRecord.email,
                name: userRecord.name,
                picture: userRecord.picture || payload.picture || "",
                exp: Date.now() + 30 * 24 * 60 * 60 * 1000
            };
            return res.status(200).json({ ok: true, token: signSessionToken(sessionUser), user: sessionUser });
        }

        if (req.method === "POST" && action === "register") {
            const { name, email, password } = body;
            const emailKey = (email || "").toLowerCase().trim();
            if (!emailKey || !password || password.length < 6) {
                return res.status(400).json({ error: "Email hợp lệ và mật khẩu tối thiểu 6 ký tự." });
            }

            const existing = await redis.get(`user:${emailKey}`);
            if (existing) {
                return res.status(409).json({ error: "Email này đã được đăng ký. Vui lòng đăng nhập." });
            }

            const salt = crypto.randomBytes(16).toString("hex");
            const userRecord = {
                email: emailKey,
                name: (name || "").trim() || emailKey.split("@")[0],
                salt,
                passwordHash: hashPassword(password, salt),
                provider: "password",
                createdAt: new Date().toISOString()
            };
            await redis.set(`user:${emailKey}`, userRecord);

            const sessionUser = {
                email: userRecord.email,
                name: userRecord.name,
                picture: "",
                exp: Date.now() + 30 * 24 * 60 * 60 * 1000
            };
            return res.status(200).json({ ok: true, token: signSessionToken(sessionUser), user: sessionUser });
        }

        if (req.method === "POST" && action === "login") {
            const { email, password } = body;
            const emailKey = (email || "").toLowerCase().trim();
            const userRecord = await redis.get(`user:${emailKey}`);

            if (!userRecord || !userRecord.passwordHash) {
                return res.status(401).json({ error: "Tài khoản không tồn tại hoặc dùng đăng nhập Google." });
            }
            if (hashPassword(password || "", userRecord.salt) !== userRecord.passwordHash) {
                return res.status(401).json({ error: "Mật khẩu đăng nhập không chính xác." });
            }

            const sessionUser = {
                email: userRecord.email,
                name: userRecord.name,
                picture: userRecord.picture || "",
                exp: Date.now() + 30 * 24 * 60 * 60 * 1000
            };
            return res.status(200).json({ ok: true, token: signSessionToken(sessionUser), user: sessionUser });
        }

        // ============================================================
        // 2. LIST MANAGED ALBUMS FOR LOGGED-IN USER (DASHBOARD)
        // ============================================================
        if (req.method === "GET" && action === "list") {
            if (!currentUser) return res.status(401).json({ error: "Vui lòng đăng nhập Studio." });

            const albumIds = (await redis.smembers(`user_albums:${currentUser.email}`)) || [];
            const userAlbums = [];

            for (const id of albumIds) {
                const record = await redis.get(`album:${id}`);
                if (record && record.ownerEmail === currentUser.email) {
                    userAlbums.push({
                        id: record.id,
                        title: record.config?.title || "Album không tên",
                        studio: record.config?.studio || "",
                        folderId: record.config?.folderId || "",
                        maxSelect: record.config?.maxSelect || 0,
                        hasPassword: Boolean(record.config?.password),
                        isLocked: Boolean(record.config?.isLocked),
                        selectedCount: Array.isArray(record.selectedNames) ? record.selectedNames.length : 0,
                        feedbackCount: Array.isArray(record.videoFeedbacks) ? record.videoFeedbacks.length : 0,
                        createdAt: record.createdAt,
                        updatedAt: record.updatedAt
                    });
                }
            }

            userAlbums.sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
            return res.status(200).json({ albums: userAlbums });
        }

        // ============================================================
        // 3. CREATE NEW ALBUM LINK
        // ============================================================
        if (req.method === "POST" && !action) {
            if (!currentUser) return res.status(401).json({ error: "Bạn cần đăng nhập Studio để tạo link." });

            const cfg = body.config;
            if (!cfg || !cfg.folderId) {
                return res.status(400).json({ error: "Thiếu thông tin thư mục Google Drive." });
            }

            const shortId = crypto.randomBytes(4).toString("hex");
            const now = new Date().toISOString();
            const record = {
                id: shortId,
                ownerEmail: currentUser.email,
                config: {
                    title: cfg.title || "Album Chọn Ảnh",
                    studio: cfg.studio || currentUser.name,
                    folderId: cfg.folderId,
                    maxSelect: Number(cfg.maxSelect) || 0,
                    password: cfg.password || "",
                    isLocked: Boolean(cfg.isLocked),
                    allowDownload: cfg.allowDownload !== false,
                    showFilename: cfg.showFilename !== false,
                    note: cfg.note || ""
                },
                selectedNames: [],
                videoFeedbacks: [],
                createdAt: now,
                updatedAt: now
            };

            await redis.set(`album:${shortId}`, record);
            await redis.sadd(`user_albums:${currentUser.email}`, shortId);
            return res.status(200).json({ ok: true, id: shortId });
        }

        // ============================================================
        // 4. GET SINGLE ALBUM (CLIENT OR OWNER ADMIN)
        // ============================================================
        if (req.method === "GET" && !action) {
            const id = sanitizeAlbumId(req.query.id);
            const passwordAttempt = String(req.query.p || "");
            if (!id) return res.status(400).json({ error: "Thiếu mã album." });

            const record = await redis.get(`album:${id}`);
            if (!record) return res.status(404).json({ error: "Không tìm thấy album hoặc link đã bị xóa." });

            const isOwner = Boolean(currentUser && record.ownerEmail === currentUser.email);

            if (record.config?.isLocked && !isOwner) {
                return res.status(423).json({
                    linkLocked: true,
                    error: "Album này đã được Studio tạm khóa chỉnh sửa/truy cập. Vui lòng liên hệ Studio nếu cần mở lại."
                });
            }

            const requiredPass = record.config?.password || "";
            if (requiredPass && !isOwner && passwordAttempt !== requiredPass) {
                return res.status(401).json({
                    locked: true,
                    title: record.config?.title || "Album Riêng Tư"
                });
            }

            const safeConfig = { ...record.config };
            if (!isOwner) delete safeConfig.password;

            return res.status(200).json({
                id: record.id,
                isOwner,
                config: safeConfig,
                selectedNames: record.selectedNames || [],
                videoFeedbacks: record.videoFeedbacks || [],
                updatedAt: record.updatedAt
            });
        }

        // ============================================================
        // 5. ADMIN UPDATE SETTINGS (LOCK/UNLOCK LINK, CHANGE PASSWORD)
        // ============================================================
        if (req.method === "PUT" && action === "update-settings") {
            const id = sanitizeAlbumId(req.query.id);
            if (!id) return res.status(400).json({ error: "Thiếu mã album." });
            if (!currentUser) return res.status(401).json({ error: "Vui lòng đăng nhập Studio." });

            const record = await redis.get(`album:${id}`);
            if (!record) return res.status(404).json({ error: "Không tìm thấy album." });
            if (record.ownerEmail !== currentUser.email) {
                return res.status(403).json({ error: "Bạn không có quyền quản trị album này." });
            }

            if (typeof body.isLocked === "boolean") {
                record.config.isLocked = body.isLocked;
            }
            if (typeof body.password === "string") {
                record.config.password = body.password.trim();
            }
            if (typeof body.maxSelect === "number") {
                record.config.maxSelect = Math.max(0, body.maxSelect);
            }
            if (typeof body.allowDownload === "boolean") {
                record.config.allowDownload = body.allowDownload;
            }

            record.updatedAt = new Date().toISOString();
            await redis.set(`album:${id}`, record);

            return res.status(200).json({ ok: true, config: record.config });
        }

        // ============================================================
        // 6. AUTO-SYNC CLIENT SELECTIONS & VIDEO TIMECODES
        // ============================================================
        if (req.method === "PUT" && !action) {
            const id = sanitizeAlbumId(req.query.id);
            if (!id) return res.status(400).json({ error: "Thiếu mã album." });

            const record = await redis.get(`album:${id}`);
            if (!record) return res.status(404).json({ error: "Không tìm thấy album." });

            const isOwner = Boolean(currentUser && record.ownerEmail === currentUser.email);
            if (record.config?.isLocked && !isOwner) {
                return res.status(423).json({ error: "Album đã bị khóa, không thể lưu thay đổi." });
            }

            if (Array.isArray(body.selectedNames)) {
                record.selectedNames = body.selectedNames;
            }
            if (Array.isArray(body.videoFeedbacks)) {
                record.videoFeedbacks = body.videoFeedbacks;
            }
            record.updatedAt = new Date().toISOString();

            await redis.set(`album:${id}`, record);
            return res.status(200).json({ ok: true, updatedAt: record.updatedAt });
        }

        // ============================================================
        // 7. DELETE ALBUM (OWNER ONLY)
        // ============================================================
        if (req.method === "DELETE") {
            const id = sanitizeAlbumId(req.query.id);
            if (!id || !currentUser) return res.status(401).json({ error: "Không có quyền thực hiện." });

            const record = await redis.get(`album:${id}`);
            if (!record) return res.status(404).json({ error: "Album không tồn tại." });
            if (record.ownerEmail !== currentUser.email) {
                return res.status(403).json({ error: "Bạn không phải chủ sở hữu album này." });
            }

            await redis.del(`album:${id}`);
            await redis.srem(`user_albums:${currentUser.email}`, id);
            return res.status(200).json({ ok: true });
        }

        return res.status(405).json({ error: "Phương thức không được hỗ trợ." });
    } catch (err) {
        return res.status(500).json({ error: err.message || "Lỗi máy chủ nội bộ." });
    }
}