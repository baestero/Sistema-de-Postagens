require("dotenv").config();

const express = require("express");
const app = express();
const postRoutes = require("./routes/postRoutes");
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ message: "API NO AR" });
});

app.use("/api", postRoutes);

app.listen(PORT, () => {
  console.log(`Servidor Rodando na porta url: http://localhost:${PORT}/`);
});
