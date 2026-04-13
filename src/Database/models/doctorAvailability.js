import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./users.js";

const DoctorAvailability = sequelize.define("DoctorAvailability", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    doctor_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },

    available_date: {
        type: DataTypes.DATEONLY, // DATEONLY for date without time
        allowNull: false,
    },

    start_time: {
        type: DataTypes.TIME,
        allowNull: false,
    },

    end_time: {
        type: DataTypes.TIME,
        allowNull: false,
    },

    status: {
        type: DataTypes.ENUM(
            "available",
            "booked",
            "unavailable"
        ),
        defaultValue: "available",
    },

    day_of_week: {
        type: DataTypes.ENUM(
            "monday",
            "tuesday",
            "wednesday",
            "thursday",
            "friday",
            "saturday",
            "sunday"
        ),
        allowNull: true, // Optional for recurring availability
    },

    is_recurring: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    }

}, {
    tableName: "DoctorAvailabilities",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
});

// Define associations
User.hasMany(DoctorAvailability, {
    foreignKey: "doctor_id",
    as: "doctorAvailabilities"
});

DoctorAvailability.belongsTo(User, {
    foreignKey: "doctor_id",
    as: "doctor"
});

export default DoctorAvailability;