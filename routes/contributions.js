import { Router } from "express";
import { listContributions, createContribution } from "../controllers/contributions.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { groupFilter } from "../middleware/groupFilter.js";
import { validateContribution } from "../middleware/contributions.js";

const router = Router();

router.get("/", groupFilter, listContributions);
router.post("/", requireAuth, validateContribution, createContribution);

export default router;
