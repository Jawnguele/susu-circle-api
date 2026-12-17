import { Router } from "express";
import { listContributions, createContribution } from "../controllers/contributions.js";
import { validateContribution } from "../middleware/contributions.js";

const router = Router();

router.get("/", listContributions);
router.post("/", validateContribution, createContribution);

export default router;
