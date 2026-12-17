
const http = require("http");

const PORT = process.env.PORT || 3000;
const DB_PASSWORD = process.env.DB_PASSWORD;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health") {
        res.writeHead(200);
        return res.end(JSON.stringify({
            status: "healthy",
            application: "Products API"
        }));
    }

    if (req.url === "/products" || req.url.startsWith("/products/")) {
        res.writeHead(200);
        return res.end(JSON.stringify({
            application: "Products API",
            version: "1.0",
            products: [
                { id: 101, name: "Laptop" },
                { id: 102, name: "Mobile" }
            ],
            databasePasswordConfigured: Boolean(DB_PASSWORD)
        }));
    }

    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Products API running on port ${PORT}`);
});