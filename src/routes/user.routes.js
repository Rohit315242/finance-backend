import express from "express";
import { getAllUsers, updateUserRoleStatus } from "../controllers/user.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = express.Router();

router.get("/", protect, authorize("admin"), getAllUsers);
router.patch("/:id", protect, authorize("admin"), updateUserRoleStatus);

export default router;