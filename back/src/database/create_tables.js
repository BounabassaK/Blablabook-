import { sequelize } from "../models/associations.js";

(async () => {
  if (process.env.NODE_ENV !== "production") {
    console.log("Syncing database");
  }
  await sequelize.sync({ force: true });

  await sequelize.close();
  if (process.env.NODE_ENV !== "production") {
    console.log("\n✅ Database synced\n");
  }
})();
