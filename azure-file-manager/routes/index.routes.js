
const { Router } = require("express");

const HomeController = require("../controllers/home.controller");

const router = Router();

// Home route
router.get("/", HomeController.index);

module.exports = router;
