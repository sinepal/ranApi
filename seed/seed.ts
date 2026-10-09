import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import seedAdmin from "./adminSeed.js";
import seedPrograms from "./programSeed.js";
import seedOtherActivities from "./otherActivitiesSeed.js";
import seedMembers from "./membersSeed.js";
import seedPublications from "./publicationSeed.js";
import seedAppreciations from "./appreciationSeed.js";

const runSeed = async (): Promise<void> => {
  try {
    await connectDB();

    await seedAdmin();
    await seedPrograms();
    await seedOtherActivities()
    await seedMembers();
    await seedPublications();
    await seedAppreciations();

    console.log("Seed completed successfully");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);

    await mongoose.disconnect();
    process.exit(1);
  }
};

runSeed();
