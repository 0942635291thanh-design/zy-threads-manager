
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Zy Threads Manager</title>
      <style>
        body {
          background: #111827;
          color: white;
          font-family: Arial, sans-serif;
          padding: 25px;
        }
        h1 { color: #f5a0c0; }
        .card {
          background: #1f2937;
          padding: 20px;
          border-radius: 12px;
          margin-top: 20px;
        }
      </style>
    </head>
    <body>
      <h1>Zy Threads Manager</h1>
      <div class="card">
        <h3>Hệ thống quản lý Threads</h3>
        <p>Server đang hoạt động.</p>
        <p>Trạng thái: Chờ kết nối Threads API</p>
      </div>
    </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Zy Threads Manager is running on port " + PORT);
});
