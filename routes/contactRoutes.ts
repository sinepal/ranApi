import { Router } from "express";

import {
createContact,
getContacts,
getContact,
updateContactStatus,
deleteContact,
} from "../controllers/contactController.js";

import protect from "../middleware/authMiddleware.js";

const router = Router();

// Public
router.post("/", createContact);

// Admin
router.get("/", protect, getContacts);
router.get("/:id", protect, getContact);
router.put("/:id/status", protect, updateContactStatus);
router.delete("/:id", protect, deleteContact);

export default router;
