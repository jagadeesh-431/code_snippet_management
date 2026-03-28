const express = require("express");
const {
  createSnippet,
  getAllSnippets,
  getSnippetsByCategory,
  searchSnippets,
  deleteSnippet,
  toggleFavorite,
  getFavoriteSnippets
} = require("../controllers/snippetController");
const { protect } = require("../middlewares/authMiddleware");
const validateRequest = require("../middlewares/validateRequest");
const {
  createSnippetValidator,
  categoryParamValidator,
  searchValidator,
  idParamValidator
} = require("../validators/snippetValidator");

const router = express.Router();

router.use(protect);

router.post("/", createSnippetValidator, validateRequest, createSnippet);
router.get("/", getAllSnippets);
router.get("/favorites", getFavoriteSnippets);
router.get("/category/:category", categoryParamValidator, validateRequest, getSnippetsByCategory);
router.get("/search", searchValidator, validateRequest, searchSnippets);
router.patch("/:id/favorite", idParamValidator, validateRequest, toggleFavorite);
router.delete("/:id", idParamValidator, validateRequest, deleteSnippet);

module.exports = router;
