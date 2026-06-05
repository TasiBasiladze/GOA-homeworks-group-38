const express = require("express");
const addCardInfo = require("../controllers/card.controller");
const cardRouter = express.Router()

cardRouter.post("/add", addCardInfo);

module.exports = cardRouter;