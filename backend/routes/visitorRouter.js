import express from "express";
import {
  getVisitorCount,
  incrementVisitorCount,
} from "../controller/visitorController.js";

const router = express.Router();

router.get("/get", getVisitorCount);
router.get("/increment", incrementVisitorCount);

export const visitorRouter = router;
