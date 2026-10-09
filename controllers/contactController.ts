import type { Request, Response } from "express";

import Contact from "../models/contact.js";

// CREATE CONTACT MESSAGE
export const createContact = async (
req: Request,
res: Response
): Promise<void> => {
try {
const { name, email, subject, message } = req.body;


if (!name || !email || !subject || !message) {
  res.status(400).json({
    message: "All fields are required",
  });
  return;
}

const contact = await Contact.create({
  name,
  email,
  subject,
  message,
});

res.status(201).json({
  message: "Your message has been sent successfully",
  contact,
});


} catch (error) {
console.error("Create contact error:", error);


res.status(500).json({
  message: "Failed to send message",
});


}
};

// GET ALL CONTACT MESSAGES
export const getContacts = async (
_req: Request,
res: Response
): Promise<void> => {
try {
const contacts = await Contact.find().sort({ createdAt: -1 });


res.status(200).json({
  contacts,
});
} catch (error) {
console.error("Get contacts error:", error);
res.status(500).json({
  message: "Failed to fetch contact messages",
});


}
};

// GET SINGLE CONTACT MESSAGE
export const getContact = async (
req: Request,
res: Response
): Promise<void> => {
try {
const contact = await Contact.findById(req.params.id);


if (!contact) {
  res.status(404).json({
    message: "Contact message not found",
  });
  return;
}

res.status(200).json({
  contact,
});


} catch (error) {
console.error("Get contact error:", error);


res.status(500).json({
  message: "Failed to fetch contact message",
});


}
};

// UPDATE CONTACT STATUS
export const updateContactStatus = async (
req: Request,
res: Response
): Promise<void> => {
try {
const { status } = req.body;


if (!["new", "read", "replied"].includes(status)) {
  res.status(400).json({
    message: "Invalid contact status",
  });
  return;
}

const contact = await Contact.findByIdAndUpdate(
  req.params.id,
  { status },
  {
    returnDocument: "after",
    runValidators: true,
  }
);

if (!contact) {
  res.status(404).json({
    message: "Contact message not found",
  });
  return;
}

res.status(200).json({
  message: "Contact status updated successfully",
  contact,
});


} catch (error) {
console.error("Update contact status error:", error);


res.status(500).json({
  message: "Failed to update contact status",
});


}
};

// DELETE CONTACT MESSAGE
export const deleteContact = async (
req: Request,
res: Response
): Promise<void> => {
try {
const contact = await Contact.findByIdAndDelete(req.params.id);


if (!contact) {
  res.status(404).json({
    message: "Contact message not found",
  });
  return;
}

res.status(200).json({
  message: "Contact message deleted successfully",
});


} catch (error) {
console.error("Delete contact error:", error);


res.status(500).json({
  message: "Failed to delete contact message",
});


}
};
