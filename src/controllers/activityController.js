import {
  createActivityDB,
  getActivityDB,
  deleteActivityDB,
} from "../models/activityModels.js";

import crypto from "crypto";

// POST
const createActivity = async (req, res) => {
  try {
    const id = crypto.randomUUID();
    const { type, topic, duration } = req.body;
    await createActivityDB(id, type, topic, duration);
    res.status(201).json({
      success: true,
      messages: "activity created",
      data: req.body,
    });
  } catch (error) {
    console.log(req.body);
    res.status(500).json({
      success: false,
      messages: error.message,
    });
  }
};

// GET
const getActivity = async (_, res) => {
  try {
    const [rows] = await getActivityDB();
    res.status(200).json({
      success: true,
      messages: "get activity success",
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      messages: error.message,
    });
  }
};

// DELETE
const deleteActivity = async (req, res) => {
  try {
    const { activity_id } = req.params;
    await deleteActivityDB(activity_id);
    res.status(204).end();
  } catch (error) {
    console.log(req.params);
    res.status(500).json({
      success: false,
      messages: error.message,
    });
  }
};

export { createActivity, getActivity, deleteActivity };
