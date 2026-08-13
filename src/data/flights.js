// Mock data for AeroGo. No backend — everything lives here.

export const AIRPORTS = [
  { code: 'HYD', city: 'Hyderabad', name: 'Rajiv Gandhi International' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj International' },
  { code: 'DEL', city: 'Delhi', name: 'Indira Gandhi International' },
  { code: 'BLR', city: 'Bangalore', name: 'Kempegowda International' },
  { code: 'MAA', city: 'Chennai', name: 'Chennai International' },
  { code: 'CCU', city: 'Kolkata', name: 'Netaji Subhas Chandra Bose International' },
  { code: 'GOI', city: 'Goa', name: 'Manohar International' },
  { code: 'PNQ', city: 'Pune', name: 'Pune International' },
];

export const AIRLINES = [
  { code: 'AG', name: 'AeroGo Airways', color: '#1B2A4A' },
  { code: 'IN', name: 'IndiJet', color: '#1FAE9C' },
  { code: 'SK', name: 'SkyVistara', color: '#E8543D' },
  { code: 'GA', name: 'GoAir Express', color: '#F5A623' },
  { code: 'AR', name: 'Akasa Route', color: '#7C5CFC' },
];

const airportByCode = Object.fromEntries(AIRPORTS.map((a) => [a.code, a]));
const airlineByCode = Object.fromEntries(AIRLINES.map((a) => [a.code, a]));

export function getAirport(code) {
  return airportByCode[code];
}

export function getAirline(code) {
  return airlineByCode[code];
}

function duration(depMinutes, arrMinutes) {
  let mins = arrMinutes - depMinutes;
  if (mins < 0) mins += 24 * 60;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return { minutes: mins, label: `${h}h ${m}m` };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function buildFlight(raw) {
  const dep = toMinutes(raw.depTime);
  const arr = toMinutes(raw.arrTime);
  return {
    ...raw,
    duration: duration(dep, arr),
    origin: getAirport(raw.originCode),
    destination: getAirport(raw.destinationCode),
    airline: getAirline(raw.airlineCode),
  };
}

// Raw flight inventory — realistic mock routes and prices (INR)
const RAW_FLIGHTS = [
  { id: 'AG101', flightNumber: 'AG 101', airlineCode: 'AG', originCode: 'HYD', destinationCode: 'BOM', depTime: '06:15', arrTime: '07:45', stops: 0, price: 4250, fareType: 'Saver' },
  { id: 'IN220', flightNumber: 'IN 220', airlineCode: 'IN', originCode: 'HYD', destinationCode: 'BOM', depTime: '09:30', arrTime: '11:10', stops: 0, price: 3899, fareType: 'Saver' },
  { id: 'SK455', flightNumber: 'SK 455', airlineCode: 'SK', originCode: 'HYD', destinationCode: 'BOM', depTime: '14:00', arrTime: '17:20', stops: 1, price: 3299, fareType: 'Value' },
  { id: 'GA310', flightNumber: 'GA 310', airlineCode: 'GA', originCode: 'HYD', destinationCode: 'BOM', depTime: '19:45', arrTime: '21:15', stops: 0, price: 4890, fareType: 'Flexi' },
  { id: 'AR118', flightNumber: 'AR 118', airlineCode: 'AR', originCode: 'HYD', destinationCode: 'DEL', depTime: '05:50', arrTime: '08:20', stops: 0, price: 5450, fareType: 'Saver' },
  { id: 'AG202', flightNumber: 'AG 202', airlineCode: 'AG', originCode: 'HYD', destinationCode: 'DEL', depTime: '11:20', arrTime: '15:05', stops: 1, price: 4720, fareType: 'Value' },
  { id: 'IN340', flightNumber: 'IN 340', airlineCode: 'IN', originCode: 'HYD', destinationCode: 'DEL', depTime: '20:10', arrTime: '22:40', stops: 0, price: 5990, fareType: 'Flexi' },
  { id: 'SK512', flightNumber: 'SK 512', airlineCode: 'SK', originCode: 'BOM', destinationCode: 'DEL', depTime: '07:00', arrTime: '09:05', stops: 0, price: 4590, fareType: 'Saver' },
  { id: 'GA430', flightNumber: 'GA 430', airlineCode: 'GA', originCode: 'BOM', destinationCode: 'DEL', depTime: '13:15', arrTime: '15:30', stops: 0, price: 4180, fareType: 'Saver' },
  { id: 'AR221', flightNumber: 'AR 221', airlineCode: 'AR', originCode: 'BOM', destinationCode: 'BLR', depTime: '06:40', arrTime: '08:10', stops: 0, price: 3550, fareType: 'Saver' },
  { id: 'AG315', flightNumber: 'AG 315', airlineCode: 'AG', originCode: 'BOM', destinationCode: 'BLR', depTime: '16:25', arrTime: '19:50', stops: 1, price: 3120, fareType: 'Value' },
  { id: 'IN450', flightNumber: 'IN 450', airlineCode: 'IN', originCode: 'DEL', destinationCode: 'BLR', depTime: '08:30', arrTime: '11:20', stops: 0, price: 5210, fareType: 'Saver' },
  { id: 'SK600', flightNumber: 'SK 600', airlineCode: 'SK', originCode: 'DEL', destinationCode: 'BLR', depTime: '18:00', arrTime: '22:35', stops: 1, price: 4675, fareType: 'Value' },
  { id: 'GA512', flightNumber: 'GA 512', airlineCode: 'GA', originCode: 'BLR', destinationCode: 'MAA', depTime: '07:10', arrTime: '08:20', stops: 0, price: 2450, fareType: 'Saver' },
  { id: 'AR330', flightNumber: 'AR 330', airlineCode: 'AR', originCode: 'BLR', destinationCode: 'MAA', depTime: '12:45', arrTime: '13:55', stops: 0, price: 2890, fareType: 'Flexi' },
  { id: 'AG404', flightNumber: 'AG 404', airlineCode: 'AG', originCode: 'MAA', destinationCode: 'CCU', depTime: '09:05', arrTime: '11:40', stops: 0, price: 4990, fareType: 'Saver' },
  { id: 'IN512', flightNumber: 'IN 512', airlineCode: 'IN', originCode: 'MAA', destinationCode: 'CCU', depTime: '15:50', arrTime: '19:10', stops: 1, price: 4210, fareType: 'Value' },
  { id: 'SK720', flightNumber: 'SK 720', airlineCode: 'SK', originCode: 'HYD', destinationCode: 'GOI', depTime: '10:15', arrTime: '11:35', stops: 0, price: 3680, fareType: 'Saver' },
  { id: 'GA615', flightNumber: 'GA 615', airlineCode: 'GA', originCode: 'BOM', destinationCode: 'GOI', depTime: '17:20', arrTime: '18:25', stops: 0, price: 2990, fareType: 'Saver' },
  { id: 'AR440', flightNumber: 'AR 440', airlineCode: 'AR', originCode: 'HYD', destinationCode: 'PNQ', depTime: '06:00', arrTime: '07:20', stops: 0, price: 2760, fareType: 'Saver' },
  { id: 'AG509', flightNumber: 'AG 509', airlineCode: 'AG', originCode: 'DEL', destinationCode: 'PNQ', depTime: '13:40', arrTime: '16:00', stops: 0, price: 4990, fareType: 'Flexi' },
  { id: 'IN630', flightNumber: 'IN 630', airlineCode: 'IN', originCode: 'CCU', destinationCode: 'DEL', depTime: '05:30', arrTime: '08:00', stops: 0, price: 5120, fareType: 'Saver' },
  { id: 'SK810', flightNumber: 'SK 810', airlineCode: 'SK', originCode: 'GOI', destinationCode: 'DEL', depTime: '11:00', arrTime: '13:35', stops: 0, price: 5680, fareType: 'Value' },
];

export const FLIGHTS = RAW_FLIGHTS.map(buildFlight);

export function searchFlights({ originCode, destinationCode }) {
  return FLIGHTS.filter(
    (f) => f.originCode === originCode && f.destinationCode === destinationCode
  );
}

// Fare comparison tiers, applied on top of a flight's base price
export const FARE_TIERS = [
  {
    id: 'basic',
    name: 'Basic',
    priceDelta: 0,
    checkedBaggage: 'Not included',
    cabinBaggage: '7 kg',
    meal: 'Not included',
    cancellation: 'Non-refundable',
    seatSelection: 'Paid',
  },
  {
    id: 'standard',
    name: 'Standard',
    priceDelta: 850,
    checkedBaggage: '15 kg',
    cabinBaggage: '7 kg',
    meal: 'Complimentary snack',
    cancellation: 'Cancellable, fee applies',
    seatSelection: 'Free (standard seats)',
  },
  {
    id: 'flex',
    name: 'Flex',
    priceDelta: 2100,
    checkedBaggage: '25 kg',
    cabinBaggage: '10 kg',
    meal: 'Complimentary full meal',
    cancellation: 'Free cancellation up to 24h before',
    seatSelection: 'Free (any seat)',
  },
];

export const TAX_RATE = 0.12; // taxes & fees applied to (base fare + fare tier delta)
