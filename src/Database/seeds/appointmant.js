import { Op } from 'sequelize';
import Appointment from '../models/appointment.js';
import User from '../models/users.js';

export const seedAppointments = async () => {
    try {
        const existingAppointments = await Appointment.count();
        if (existingAppointments > 0) {
            console.log('Appointments already exist, skipping seed 🔥');
            return;
        }

        // Get patient and doctor IDs
        const patients = await User.findAll({
            where: {
                [Op.or]: [
                    { role: 'patient' },
                    { role: '' },
                    { role: null }
                ]
            },
            attributes: ['id'],
            limit: 2
        });

        const doctors = await User.findAll({
            where: { role: 'doctor' },
            attributes: ['id'],
            limit: 2
        });

        if (patients.length === 0 || doctors.length === 0) {
            console.log('No patients or doctors found, skipping appointment seed 🔥');
            return;
        }

        const appointments = [
            {
                patient_id: patients[0].id,
                doctor_id: doctors[0].id,
                appointment_date: new Date('2026-04-15T10:00:00Z'),
                reason: 'Regular checkup',
                status: 'scheduled'
            },
            {
                patient_id: patients[1].id,
                doctor_id: doctors[0].id,
                appointment_date: new Date('2026-04-16T14:30:00Z'),
                reason: 'Follow-up consultation',
                status: 'scheduled'
            },
            {
                patient_id: patients[0].id,
                doctor_id: doctors[0].id,
                appointment_date: new Date('2026-04-18T09:15:00Z'),
                reason: 'Blood test results review',
                status: 'scheduled'
            },
            {
                patient_id: patients[1].id,
                doctor_id: doctors[0].id,
                appointment_date: new Date('2026-04-10T11:00:00Z'),
                reason: 'Annual physical examination',
                status: 'completed'
            },
            {
                patient_id: patients[0].id,
                doctor_id: doctors[0].id,
                appointment_date: new Date('2026-04-05T16:00:00Z'),
                reason: 'Emergency consultation',
                status: 'cancelled'
            }
        ];

        await Appointment.bulkCreate(appointments);
        console.log('Appointments seeded successfully 🔥');
    } catch (error) {
        console.error('Appointment seed failed:', error.message);
    }
};