const Snippet = require("../models/Snippet");
const ApiError = require("../utils/apiError");
const asyncHandler = require("../utils/asyncHandler");

const createSnippet = asyncHandler(async (req, res) => {
  const { title, code, language, category, tags = [], description = "" } = req.body;

  const snippet = await Snippet.create({
    title,
    code,
    language,
    category,
    tags,
    description,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    message: "Snippet created successfully",
    data: snippet
  });
});

const getAllSnippets = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
  const skip = (page - 1) * limit;

  const filter = {
    createdBy: req.user._id
  };

  if (req.query.category) {
    filter.category = req.query.category.toLowerCase();
  }

  if (req.query.tag) {
    filter.tags = req.query.tag.toLowerCase();
  }

  if (req.query.search) {
    const searchRegex = new RegExp(req.query.search, "i");
    filter.$or = [{ title: searchRegex }, { tags: searchRegex }];
  }

  const [snippets, total] = await Promise.all([
    Snippet.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Snippet.countDocuments(filter)
  ]);

  res.status(200).json({
    success: true,
    data: snippets,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  });
});

const getSnippetsByCategory = asyncHandler(async (req, res) => {
  const { category } = req.params;

  const snippets = await Snippet.find({
    createdBy: req.user._id,
    category: category.toLowerCase()
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: snippets
  });
});

const searchSnippets = asyncHandler(async (req, res) => {
  const { q } = req.query;

  const snippets = await Snippet.find({
    createdBy: req.user._id,
    $or: [{ title: { $regex: q, $options: "i" } }, { tags: { $regex: q, $options: "i" } }]
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: snippets
  });
});

const deleteSnippet = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const snippet = await Snippet.findOne({ _id: id, createdBy: req.user._id });
  if (!snippet) {
    throw new ApiError(404, "Snippet not found");
  }

  await snippet.deleteOne();

  res.status(200).json({
    success: true,
    message: "Snippet deleted successfully"
  });
});

const toggleFavorite = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const snippet = await Snippet.findById(id);
  if (!snippet) {
    throw new ApiError(404, "Snippet not found");
  }

  const userId = req.user._id.toString();
  const alreadyFavorited = snippet.favoritedBy.some(
    (favUserId) => favUserId.toString() === userId
  );

  if (alreadyFavorited) {
    snippet.favoritedBy = snippet.favoritedBy.filter(
      (favUserId) => favUserId.toString() !== userId
    );
  } else {
    snippet.favoritedBy.push(req.user._id);
  }

  await snippet.save();

  res.status(200).json({
    success: true,
    message: alreadyFavorited ? "Removed from favorites" : "Added to favorites",
    data: {
      snippetId: snippet._id,
      favorited: !alreadyFavorited,
      favoritesCount: snippet.favoritedBy.length
    }
  });
});

const getFavoriteSnippets = asyncHandler(async (req, res) => {
  const snippets = await Snippet.find({
    createdBy: req.user._id,
    favoritedBy: req.user._id
  }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: snippets
  });
});

module.exports = {
  createSnippet,
  getAllSnippets,
  getSnippetsByCategory,
  searchSnippets,
  deleteSnippet,
  toggleFavorite,
  getFavoriteSnippets
};
