import mongoose, { Document, Schema } from "mongoose";

export interface IContact extends Document {
name: string;
email: string;
subject: string;
message: string;
status: "new" | "read" | "replied";
}

const contactSchema = new Schema<IContact>(
{
name: {
type: String,
required: true,
trim: true,
},


email: {
  type: String,
  required: true,
  trim: true,
  lowercase: true,
},

subject: {
  type: String,
  required: true,
  trim: true,
},

message: {
  type: String,
  required: true,
  trim: true,
},

status: {
  type: String,
  enum: ["new", "read", "replied"],
  default: "new",
},


},
{
timestamps: true,
}
);

const Contact = mongoose.model<IContact>("Contact", contactSchema);

export default Contact;
