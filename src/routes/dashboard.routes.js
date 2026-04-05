import express from "express";
import {
  getSummary,
  getCategoryBreakdown,
  getRecentActivity
} from "../controllers/dashboard.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/summary", protect, authorize("admin", "analyst", "viewer"), getSummary);
router.get("/category-breakdown", protect, authorize("admin", "analyst"), getCategoryBreakdown);
router.get("/recent-activity", protect, authorize("admin", "analyst", "viewer"), getRecentActivity);

export default router;