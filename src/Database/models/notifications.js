import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./users.js";
import Appointment from "./appointment.js";

const Notification = sequelize.define("Notification", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    sender_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },

    receiver_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: User,
            key: 'id'
        }
    },

    appointment_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: Appointment,
            key: 'id'
        }
    },

    type: {
        type: DataTypes.ENUM(
            "appointment_request",
            "appointment_approved",
            "appointment_cancelled",
            "appointment_completed",
            "general"
        ),
        allowNull: false,
    },

    title: {
        type: DataTypes.STRING,
        allowNull: false,
    },

    message: {
        type: DataTypes.TEXT,
        allowNull: false,
    },

    status: {
        type: DataTypes.ENUM(
            "unread",
            "read",
            "acted_upon"
        ),
        defaultValue: "unread",
    },

    action_taken: {
        type: DataTypes.ENUM(
            "pending",
            "approved",
            "cancelled",
            "completed"
        ),
        defaultValue: "pending",
    },

    metadata: {
        type: DataTypes.JSON,
        allowNull: true, // Store additional data like appointment details
    }

}, {
    tableName: "Notifications",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
});

// Define associations
User.hasMany(Notification, {
    foreignKey: "sender_id",
    as: "sentNotifications"
});

User.hasMany(Notification, {
    foreignKey: "receiver_id",
    as: "receivedNotifications"
});

Notification.belongsTo(User, {
    foreignKey: "sender_id",
    as: "sender"
});

Notification.belongsTo(User, {
    foreignKey: "receiver_id",
    as: "receiver"
});

Notification.belongsTo(Appointment, {
    foreignKey: "appointment_id",
    as: "appointment"
});

Appointment.hasMany(Notification, {
    foreignKey: "appointment_id",
    as: "notifications"
});

export default Notification;