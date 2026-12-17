import { Router } from "express";
import {
  listGroups,
  getGroup,
  getGroupTotal,
  createGroup,
  updateGroup,
  deleteGroup,
} from "../controllers/groups.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { checkGroupOwner } from "../middleware/checkGroupOwner.js";
import { validateGroup, findGroup } from "../middleware/groups.js";

const router = Router();

router.get("/", listGroups);
router.post("/", requireAuth, validateGroup, createGroup);
router.get("/:id", findGroup, getGroup);
router.get("/:id/total", findGroup, getGroupTotal);
router.patch("/:id", requireAuth, findGroup, checkGroupOwner, validateGroup, updateGroup);
router.delete("/:id", requireAuth, findGroup, checkGroupOwner, deleteGroup);

export default router;
