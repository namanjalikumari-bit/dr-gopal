// Single source of truth for clinic details.
export const DOCTOR = {
  name: 'Dr. Gopal',
  qualification: 'MBBS',
  specialization: 'General Physician',
  experience: '2.5 Years',
  phone: '7462009860',
  phoneIntl: '917462009860', // for WhatsApp/tel deep links
  email: 'gopalkumarpmt@gmail.com',
  address: 'Bhankrota, Jaipur, Rajasthan - 302026',
  association:
    'Currently associated with Geetanjali Medical College; private consultation available in Bhankrota, Jaipur.',
  workplace: 'Geetanjali Medical College',
  fee: 100,
  // Set VITE_UPI_ID in client/.env (falls back to a placeholder if unset).
  upiId: import.meta.env.VITE_UPI_ID || 'YOUR_UPI_ID@upi',
};

export const WHATSAPP_LINK = (text = 'Hello Dr. Gopal, I would like to book an appointment.') =>
  `https://wa.me/${DOCTOR.phoneIntl}?text=${encodeURIComponent(text)}`;

export const CALL_LINK = `tel:+${DOCTOR.phoneIntl}`;

export const UPI_LINK = () =>
  `upi://pay?pa=${DOCTOR.upiId}&pn=DrGopalClinic&am=${DOCTOR.fee}&cu=INR`;

// Clinic location: Bhankrota, Jaipur, Rajasthan - 302026
export const CLINIC_LAT = 26.8510318;
export const CLINIC_LNG = 75.6852335;

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${CLINIC_LAT},${CLINIC_LNG}&z=15&output=embed`;

export const MAP_VIEW_LINK = `https://www.google.com/maps/search/?api=1&query=${CLINIC_LAT},${CLINIC_LNG}`;

export const MAP_DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${CLINIC_LAT},${CLINIC_LNG}`;

export const REVIEWS = [
  { text: 'Very polite and helpful doctor. Explained everything clearly.', name: 'Verified Patient' },
  { text: 'Good consultation experience and quick response.', name: 'Verified Patient' },
  { text: 'Appointment booking was simple and convenient.', name: 'Verified Patient' },
  { text: 'Dr. Gopal listens carefully and gives practical advice.', name: 'Verified Patient' },
];
