
const http = require("http");

const PORT = process.env.PORT || 3000;
const API_TOKEN = process.env.API_TOKEN;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health") {
        res.writeHead(200);
        return res.end(JSON.stringify({
            status: "healthy",
            application: "Users API"
        }));
    }

    if (req.url === "/users" || req.url.startsWith("/users/")) {
        res.writeHead(200);
        return res.end(JSON.stringify({
            application: "Users API",
            version: "1.0",
            users: [
                { id: 1, name: "Omkar" },
                { id: 2, name: "Rahul" }
            ],
            secretConfigured: Boolean(API_TOKEN)
        }));
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Users API running on port ${PORT}`);
});