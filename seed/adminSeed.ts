import Admin from "../models/admin.js";

const seedAdmin = async (): Promise<void> => {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be defined in .env"
    );
  }

  const existingAdmin = await Admin.findOne({ email });

  if (existingAdmin) {
    console.log(`Admin already exists: ${email}`);
    return;
  }

  await Admin.create({
    name,
    email,
    password,
  });

  console.log(`Admin created successfully: ${email}`);
};

export default seedAdmin;