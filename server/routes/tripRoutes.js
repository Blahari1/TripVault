const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTrip,
  getTrips,
  getTrip,
  updateTrip,
  deleteTrip,
} = require("../controllers/tripController");

router.use(protect);

router.route("/").post(createTrip).get(getTrips);

router.route("/:id").get(getTrip).put(updateTrip).delete(deleteTrip);

module.exports = router;
