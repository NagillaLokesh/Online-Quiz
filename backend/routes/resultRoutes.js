const express =
  require("express");

const router =
  express.Router();

const protect =
  require(
    "../middleware/authMiddleware"
  );

const {
  saveResult,
  getMyResults,
  getLeaderboard
} = require(
  "../controllers/resultController"
);

router.post(
  "/",
  protect,
  saveResult
);

router.get(
  "/my",
  protect,
  getMyResults
);

router.get(
  "/leaderboard",
  getLeaderboard
);

module.exports =
  router;