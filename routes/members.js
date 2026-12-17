import { Router } from "express";
import { listMembers, createMember, updateMember, deleteMember } from "../controllers/members.js";
import { validateMember, findMember } from "../middleware/members.js";

const router = Router();

router.get("/", listMembers);
router.post("/", validateMember, createMember);
router.patch("/:id", findMember, updateMember);
router.delete("/:id", findMember, deleteMember);

export default router;
