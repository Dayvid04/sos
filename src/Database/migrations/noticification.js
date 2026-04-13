import sequelize from "../../config/db.js";
import Notification from "../models/notifications.js";

export const createNotificationTable = async () => {
    await sequelize.authenticate();
    await Notification.sync({ alter: true, logging: false });
    console.log("Notifications table created successfully🔥🔥🔥🔥🔥🔥");
    console.log("Notifications table created or updated successfully🔥🔥🔥🔥🔥🔥");
}