import { dbPool } from "../config/database.js";

const createActivityDB = async (activity_id, type, topic, duration) => {
  const SQLQuery =
    "INSERT INTO activity (activity_id, type, topic, duration) VALUES (?, ?, ?, ?)";
  return dbPool.execute(SQLQuery, [activity_id, type, topic, duration]);
};

const getActivityDB = async () => {
  const SQLQuery = "SELECT * FROM activity";
  return dbPool.execute(SQLQuery);
};

const deleteActivityDB = async (activity_id) => {
  const SQLQuery = "DELETE FROM activity WHERE activity_id=?";
  return dbPool.execute(SQLQuery, [activity_id]);
};

export { createActivityDB, getActivityDB, deleteActivityDB };
