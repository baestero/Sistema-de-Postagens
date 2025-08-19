const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const { body, validationResult } = require("express-validator");

router.get("/post", async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.status(200).json(posts);
  } catch {
    res.status(500).json({ error: "Erro ao buscar posts" });
  }
});

router.post(
  "/post",
  [
    body("titulo").notEmpty().withMessage("Titulo é obrigatório"),
    body("conteudo").notEmpty().withMessage("Conteudo é obrigatório"),
  ],

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { titulo, conteudo } = req.body;

      const novoPost = await Post.create({ titulo, conteudo });

      res.status(201).json({
        message: "Post criado com sucesso!",
        post: novoPost,
      });
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar postagem" });
    }
  }
);

router.delete("/post/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findByPk(id);

    if (!post) {
      return res.status(404).json({ error: "Post não encontrado" });
    }

    await post.destroy();
    res.status(200).json({ message: "Post deletado com sucesso!" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar postagem" });
  }
});

module.exports = router;
