import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./users.js";

const Appointment = sequelize.define("Appointment", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    patient_id: {
        type: DataTypes.UUID,
        allowNull: false,
    },

    doctor_id: {
        type: DataTypes.UUID,
        allowNull: false,
    },

    appointment_date: {
        type: DataTypes.DATE,
        allowNull: false,
    },

    reason: {
        type: DataTypes.STRING,
    },

    status: {
        type: DataTypes.ENUM(
            "scheduled",
            "completed",
            "cancelled"
        ),
        defaultValue: "scheduled",
    }

}, {
    tableName: "Appointments",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
});

User.hasMany(Appointment, {
    foreignKey: "patient_id",
    as: "patientAppointments"
});

User.hasMany(Appointment, {
    foreignKey: "doctor_id",
    as: "userAppointments"
});

Appointment.belongsTo(User, {
    foreignKey: "patient_id",
    as: "patient"
});

Appointment.belongsTo(User, {
    foreignKey: "doctor_id",
    as: "doctors"
});

User.hasMany(Appointment, {
    foreignKey: "doctor_id",
    as: "doctorAppointments"
});

Appointment.belongsTo(User, {
    foreignKey: "patient_id",
    as: "patients"
});

Appointment.belongsTo(User, {
    foreignKey: "doctor_id",
    as: "doctor"
});

export default Appointment;