import { Router } from "express";
import { listGroups, getGroup, createGroup, deleteGroup } from "../controllers/groups.js";
import { validateGroup, findGroup } from "../middleware/groups.js";

const router = Router();

router.get("/", listGroups);
router.post("/", validateGroup, createGroup);
router.get("/:id", findGroup, getGroup);
router.delete("/:id", findGroup, deleteGroup);

export default router;
