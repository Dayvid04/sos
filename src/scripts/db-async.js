import sequelize from "../config/db.js";
import "../Database/models/index.js";
import { createUserTable } from "../Database/migrations/user.js";
import { seedUsers } from "../Database/seeds/users.js";

const syncDatabase = async () => {
    try {
        console.log("Starting database sync...");
        await sequelize.authenticate();
        console.log("Database connection established successfully");
        await createUserTable();
        await sequelize.sync({ alter: true, logging: false });
        await seedUsers();
        console.log("Database synced successfully 🔥🔥🔥🔥🔥🔥");
        process.exit(0);
    } catch (error) {
        console.error("Database sync failed:", error);
        process.exit(1);
    }
};
syncDatabase();