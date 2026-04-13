import DoctorAvailability from '../models/doctorAvailability.js';
import User from '../models/users.js';

export const seedDoctorAvailability = async () => {
    try {
        const existingAvailability = await DoctorAvailability.count();
        if (existingAvailability > 0) {
            console.log('Doctor availability already exists, skipping seed 🔥');
            return;
        }

        // Get doctor IDs
        const doctors = await User.findAll({
            where: { role: 'doctor' },
            attributes: ['id'],
            limit: 5
        });

        if (doctors.length === 0) {
            console.log('No doctors found, skipping doctor availability seed 🔥');
            return;
        }

        const availabilityData = [];

        // Create availability for each doctor for the next 7 days
        doctors.forEach(doctor => {
            // Monday to Friday availability (9 AM - 5 PM)
            for (let i = 0; i < 7; i++) {
                const date = new Date();
                date.setDate(date.getDate() + i);

                // Skip weekends for this example (Saturday = 6, Sunday = 0)
                if (date.getDay() === 0 || date.getDay() === 6) continue;

                availabilityData.push({
                    doctor_id: doctor.id,
                    available_date: date.toISOString().split('T')[0], // YYYY-MM-DD format
                    start_time: '09:00:00',
                    end_time: '17:00:00',
                    status: 'available',
                    day_of_week: getDayOfWeek(date.getDay()),
                    is_recurring: true
                });
            }
        });

        await DoctorAvailability.bulkCreate(availabilityData);
        console.log(`Seeded ${availabilityData.length} doctor availability slots 🔥`);

    } catch (error) {
        console.error('Error seeding doctor availability:', error);
    }
};

// Helper function to get day of week string
function getDayOfWeek(dayIndex) {
    const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return days[dayIndex];
}