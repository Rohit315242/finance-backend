import express from "express";
import {
  createRecord,
  getRecords,
  getRecordById,
  updateRecord,
  deleteRecord
} from "../controllers/record.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import { recordValidator } from "../validators/record.validator.js";
import { handleValidation } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.post("/", protect, authorize("admin"), recordValidator, handleValidation, createRecord);
router.get("/", protect, authorize("admin", "analyst"), getRecords);
router.get("/:id", protect, authorize("admin", "analyst"), getRecordById);
router.patch("/:id", protect, authorize("admin"), updateRecord);
router.delete("/:id", protect, authorize("admin"), deleteRecord);

export default router;