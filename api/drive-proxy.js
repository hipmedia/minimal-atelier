import { Readable } from "node:stream";

export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        return res.status(204).end();
    }

    const apiKey = (process.env.GOOGLE_DRIVE_API_KEY || "").trim();
    if (!apiKey) {
        return res.status(500).json({
            error: "BACKEND_MISSING_KEY: Vercel chưa nhận biến GOOGLE_DRIVE_API_KEY."
        });
    }

    const action = String(req.query.action || "list");
    const folderId = String(req.query.folderId || "").replace(/[^a-zA-Z0-9_-]/g, "");
    const fileId = String(req.query.fileId || "").replace(/[^a-zA-Z0-9_-]/g, "");
    const pageToken = String(req.query.pageToken || "");

    try {
        // 1. Lấy thông tin thư mục
        if (action === "meta") {
            if (!folderId) {
                return res.status(400).json({ error: "Thiếu folderId" });
            }
            const googleUrl = `https://www.googleapis.com/drive/v3/files/${folderId}?fields=id,name,mimeType&supportsAllDrives=true&includeItemsFromAllDrives=true&key=${encodeURIComponent(apiKey)}`;
            const driveRes = await fetch(googleUrl);
            const data = await driveRes.json();
            return res.status(driveRes.status).json(data);
        }

        // 2. Lấy danh sách file con
        if (action === "list") {
            if (!folderId) {
                return res.status(400).json({ error: "Thiếu folderId" });
            }
            const q = encodeURIComponent(`'${folderId}' in parents and trashed = false`);
            const fields = encodeURIComponent("nextPageToken,files(id,name,mimeType,size,thumbnailLink,webContentLink)");
            let googleUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&pageSize=1000&orderBy=name&supportsAllDrives=true&includeItemsFromAllDrives=true&key=${encodeURIComponent(apiKey)}`;
            if (pageToken) {
                googleUrl += `&pageToken=${encodeURIComponent(pageToken)}`;
            }

            const driveRes = await fetch(googleUrl);
            const data = await driveRes.json();
            return res.status(driveRes.status).json(data);
        }

        // 3. Stream video hoặc tải binary file gốc từ Drive
        if (action === "stream" || action === "download") {
            if (!fileId) {
                return res.status(400).send("Missing fileId");
            }

            const googleMediaUrl = `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media&supportsAllDrives=true&key=${encodeURIComponent(apiKey)}`;
            const forwardHeaders = {};
            if (req.headers.range) {
                forwardHeaders["Range"] = req.headers.range;
            }

            const driveRes = await fetch(googleMediaUrl, { headers: forwardHeaders });
            if (!driveRes.ok && driveRes.status !== 206) {
                const errText = await driveRes.text();
                return res.status(driveRes.status).json({
                    error: `Drive Media Error (${driveRes.status}): ${errText}`
                });
            }

            ["content-type", "content-length", "content-range", "accept-ranges"].forEach((h) => {
                const val = driveRes.headers.get(h);
                if (val) res.setHeader(h, val);
            });

            res.status(driveRes.status);
            if (driveRes.body) {
                Readable.fromWeb(driveRes.body).pipe(res);
                return;
            }
            return res.end();
        }

        return res.status(400).json({ error: "Action không hợp lệ" });
    } catch (err) {
        return res.status(500).json({ error: `PROXY_EXCEPTION: ${err.message}` });
    }
}