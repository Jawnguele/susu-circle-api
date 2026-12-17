// Runs after requireAuth and findGroup. 401 is "who are you?", 403 is "not yours".
export function checkGroupOwner(req, res, next) {
  if (String(req.group.ownerId) !== req.user.id) {
    return res.status(403).json({ error: "Only the group's owner can do that" });
  }
  next();
}
