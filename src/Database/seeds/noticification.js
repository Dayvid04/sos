import Notification from '../models/notifications.js';
import Appointment from '../models/appointment.js';
import User from '../models/users.js';

export const seedNotifications = async () => {
    try {
        const existingNotifications = await Notification.count();
        if (existingNotifications > 0) {
            console.log('Notifications already exist, skipping seed 🔥');
            return;
        }

        // Get existing appointments and users
        const appointments = await Appointment.findAll({
            include: [
                { model: User, as: 'patient', attributes: ['id', 'fullName'] },
                { model: User, as: 'doctor', attributes: ['id', 'fullName'] }
            ],
            limit: 5
        });

        if (appointments.length === 0) {
            console.log('No appointments found, skipping notification seed 🔥');
            return;
        }

        const notifications = [];

        // Create appointment request notifications for each appointment
        for (const appointment of appointments) {
            // Appointment request notification (from patient to doctor)
            notifications.push({
                sender_id: appointment.patient_id,
                receiver_id: appointment.doctor_id,
                appointment_id: appointment.id,
                type: 'appointment_request',
                title: 'New Appointment Request',
                message: `${appointment.patient.fullName} has requested an appointment for ${appointment.appointment_date.toLocaleDateString()} at ${appointment.appointment_date.toLocaleTimeString()}. Reason: ${appointment.reason || 'Not specified'}`,
                status: 'read', // Mark as read since we're seeding historical data
                action_taken: appointment.status === 'scheduled' ? 'approved' : appointment.status === 'cancelled' ? 'cancelled' : 'pending',
                metadata: {
                    appointment_date: appointment.appointment_date,
                    reason: appointment.reason
                }
            });

            // If appointment is approved, create approval notification (from doctor to patient)
            if (appointment.status === 'scheduled') {
                notifications.push({
                    sender_id: appointment.doctor_id,
                    receiver_id: appointment.patient_id,
                    appointment_id: appointment.id,
                    type: 'appointment_approved',
                    title: 'Appointment Approved',
                    message: `Dr. ${appointment.doctor.fullName} has approved your appointment request for ${appointment.appointment_date.toLocaleDateString()} at ${appointment.appointment_date.toLocaleTimeString()}.`,
                    status: 'unread',
                    action_taken: 'approved',
                    metadata: {
                        approved_at: new Date(),
                        appointment_date: appointment.appointment_date
                    }
                });
            }

            // If appointment is cancelled, create cancellation notification
            if (appointment.status === 'cancelled') {
                notifications.push({
                    sender_id: appointment.doctor_id,
                    receiver_id: appointment.patient_id,
                    appointment_id: appointment.id,
                    type: 'appointment_cancelled',
                    title: 'Appointment Cancelled',
                    message: `Dr. ${appointment.doctor.fullName} has cancelled your appointment scheduled for ${appointment.appointment_date.toLocaleDateString()} at ${appointment.appointment_date.toLocaleTimeString()}.`,
                    status: 'unread',
                    action_taken: 'cancelled',
                    metadata: {
                        cancelled_at: new Date(),
                        appointment_date: appointment.appointment_date
                    }
                });
            }
        }

        // Add some additional sample notifications
        const doctors = await User.findAll({ where: { role: 'doctor' }, limit: 2 });
        const patients = await User.findAll({ where: { role: 'patient' }, limit: 2 });

        if (doctors.length > 0 && patients.length > 0) {
            // General notification example
            notifications.push({
                sender_id: doctors[0].id,
                receiver_id: patients[0].id,
                appointment_id: null,
                type: 'general',
                title: 'Welcome to Our Clinic',
                message: 'Welcome to our healthcare system! You can now book appointments with our qualified doctors.',
                status: 'unread',
                action_taken: 'pending',
                metadata: {
                    welcome_message: true
                }
            });

            // Another general notification
            notifications.push({
                sender_id: doctors[0].id,
                receiver_id: patients[1].id,
                appointment_id: null,
                type: 'general',
                title: 'Health Tips',
                message: 'Remember to schedule regular check-ups for better health maintenance.',
                status: 'unread',
                action_taken: 'pending',
                metadata: {
                    health_tip: true
                }
            });
        }

        await Notification.bulkCreate(notifications);
        console.log(`Seeded ${notifications.length} notifications 🔥`);

    } catch (error) {
        console.error('Error seeding notifications:', error);
    }
};