const { body, query, param } = require("express-validator");

const createSnippetValidator = [
  body("title").trim().notEmpty().withMessage("Title is required"),
  body("code").notEmpty().withMessage("Code is required"),
  body("language").trim().notEmpty().withMessage("Language is required"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("tags").optional().isArray().withMessage("Tags must be an array of strings"),
  body("description").optional().isString().withMessage("Description must be text")
];

const categoryParamValidator = [
  param("category").trim().notEmpty().withMessage("Category param is required")
];

const searchValidator = [
  query("q").trim().notEmpty().withMessage("Search query 'q' is required")
];

const idParamValidator = [
  param("id").isMongoId().withMessage("Invalid snippet id")
];

module.exports = {
  createSnippetValidator,
  categoryParamValidator,
  searchValidator,
  idParamValidator
};
