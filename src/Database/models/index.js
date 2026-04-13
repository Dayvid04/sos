import sequelize from "../../config/db.js";
import User from "./users.js";
import Appointment from "./appointment.js";

const db={
    sequelize,
    User,
    Appointment
}
export default db;