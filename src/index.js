import express from "express";
import router from "./routes/activityRoutes.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use("/activity", router);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
