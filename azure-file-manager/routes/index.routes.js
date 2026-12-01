
const { Router } = require("express");

const HomeController = require("../controllers/home.controller");
const AzureController = require("../controllers/azure.controller");

const router = Router();

// Home route
router.get("/", HomeController.index);

// Azure connection test
router.get("/azure/status", AzureController.status);

module.exports = router;
