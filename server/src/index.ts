import express from "express";
import path from "path";
import open from "open";

const app = express();

const rootDir = path.resolve(__dirname, "..", "..");

app.use(express.static(rootDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(rootDir, "index.html"));
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  const url = `http://localhost:${PORT}/`;
  void open(url);
});




