import express from "express";
import { getHierarchy } from "../controllers/hierarchy.controller.js";

const router = express.Router();

router.get("/", getHierarchy);

export default router;
