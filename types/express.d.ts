import type Admin from "../models/admin.js";

declare global {
  namespace Express {
    interface Request {
      admin?: InstanceType<typeof Admin>;
    }
  }
}
export {};