import { Router } from "express";
import { listMembers, createMember, updateMember, deleteMember } from "../controllers/members.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { validateMember, findMember } from "../middleware/members.js";

const router = Router();

router.get("/", listMembers);
router.post("/", requireAuth, validateMember, createMember);
router.patch("/:id", requireAuth, findMember, updateMember);
router.delete("/:id", requireAuth, findMember, deleteMember);

export default router;
