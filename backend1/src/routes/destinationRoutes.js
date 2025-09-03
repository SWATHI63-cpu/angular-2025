// routes/destinationRoutes.js
const express = require("express");
const router = express.Router();
const {
  getDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination
} = require("../controllers/destinationController");
const protect = require("../middleware/authMiddleware"); // your JWT middleware

router.get("/", protect, getDestinations);
router.get("/:id", protect, getDestinationById);
router.put("/:id", protect, updateDestination);
router.delete("/:id", protect, deleteDestination);

module.exports = router;

