import express from "express";
import {
  createActivity,
  deleteActivity,
  getActivity,
} from "../controllers/activityController.js";

const router = express.Router();

// post
router.post("/", createActivity);

// get
router.get("/", getActivity);

// delete
router.delete("/:activity_id", deleteActivity);

export default router;
