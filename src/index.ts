import express from "express";

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("hellow from backend");
});

app.listen(PORT, () => [
  console.log(`server is listening on the PORT-${PORT}`),
]);
