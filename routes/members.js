import { Router } from "express";
import { listMembers, createMember, updateMember, deleteMember } from "../controllers/members.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { checkId } from "../middleware/checkId.js";
import { validateMember, findMember } from "../middleware/members.js";

const router = Router();

router.get("/", listMembers);
router.post("/", requireAuth, validateMember, createMember);
router.patch("/:id", requireAuth, checkId, findMember, updateMember);
router.delete("/:id", requireAuth, checkId, findMember, deleteMember);

export default router;
