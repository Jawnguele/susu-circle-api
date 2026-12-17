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
import { checkId } from "../middleware/checkId.js";
import { checkGroupOwner } from "../middleware/checkGroupOwner.js";
import { validateGroup, findGroup } from "../middleware/groups.js";

const router = Router();

router.get("/", listGroups);
router.post("/", requireAuth, validateGroup, createGroup);
router.get("/:id", checkId, findGroup, getGroup);
router.get("/:id/total", checkId, findGroup, getGroupTotal);
router.patch("/:id", requireAuth, checkId, findGroup, checkGroupOwner, validateGroup, updateGroup);
router.delete("/:id", requireAuth, checkId, findGroup, checkGroupOwner, deleteGroup);

export default router;
