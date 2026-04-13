import sequelize from "../../config/db.js";
import Appointment from "../models/appointment.js";

export const createAppointmentTable = async () => {
    await sequelize.authenticate();
    await Appointment.sync({ alter: true, logging: false });
    console.log("Appointments table created successfully🔥🔥🔥🔥🔥🔥");
    console.log("Appointments table created or updated successfully🔥🔥🔥🔥🔥🔥");
}