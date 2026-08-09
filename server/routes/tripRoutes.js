const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const {
  createTrip,
  getTrips,
  getTrip,
  updateTrip,
  deleteTrip,
  uploadTripImage,
} = require("../controllers/tripController");

router.use(protect);

router.route("/").post(createTrip).get(getTrips);

router.route("/:id").get(getTrip).put(updateTrip).delete(deleteTrip);

router.post("/:id/upload", upload.single("image"), uploadTripImage);

module.exports = router;
