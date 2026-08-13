import { useState, useMemo } from 'react';
import { ChevronLeft } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import SearchResults from './components/SearchResults';
import FareComparison from './components/FareComparison';
import SeatMap from './components/SeatMap';
import PassengerForm from './components/PassengerForm';
import BookingSummary from './components/BookingSummary';
import Confirmation from './components/Confirmation';
import BookingHistory from './components/BookingHistory';
import { useBookingHistory } from './hooks/useBookingHistory';
import { generateBookingReference } from './utils/helpers';
import { FARE_TIERS } from './data/flights';

// View flow: home -> results -> fare -> seat -> passenger -> summary -> confirmation
//            navbar can also jump straight to bookings at any time
export default function App() {
  const [view, setView] = useState('home');
  const [searchParams, setSearchParams] = useState(null);
  const [activeLegIndex, setActiveLegIndex] = useState(0);
  const [flightsByLeg, setFlightsByLeg] = useState({});
  const [fareId, setFareId] = useState('standard');
  const [seat, setSeat] = useState(null);
  const [passenger, setPassenger] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [confirming, setConfirming] = useState(false);

  const { bookings, addBooking } = useBookingHistory();

  const legs = useMemo(() => {
    if (!searchParams) return [];
    if (searchParams.tripType === 'multicity') {
      return searchParams.segments.map((s) => ({ originCode: s.origin, destinationCode: s.destination, date: s.date }));
    }
    if (searchParams.tripType === 'roundtrip') {
      return [
        { originCode: searchParams.origin, destinationCode: searchParams.destination, date: searchParams.departDate, label: 'Outbound' },
        { originCode: searchParams.destination, destinationCode: searchParams.origin, date: searchParams.returnDate, label: 'Return' },
      ];
    }
    return [{ originCode: searchParams.origin, destinationCode: searchParams.destination, date: searchParams.departDate }];
  }, [searchParams]);

  const selectedLegs = useMemo(
    () => legs.map((leg, idx) => ({ leg, flight: flightsByLeg[idx] })).filter((l) => l.flight),
    [legs, flightsByLeg]
  );

  const resetBookingFlow = () => {
    setFlightsByLeg({});
    setActiveLegIndex(0);
    setFareId('standard');
    setSeat(null);
    setPassenger(null);
    setConfirmedBooking(null);
  };

  const goHome = () => {
    resetBookingFlow();
    setSearchParams(null);
    setView('home');
  };

  const handleSearch = (params) => {
    setSearchParams(params);
    resetBookingFlow();
    setView('results');
  };

  const handleSelectFlight = (flight, legIndex) => {
    const nextFlightsByLeg = { ...flightsByLeg, [legIndex]: flight };
    setFlightsByLeg(nextFlightsByLeg);

    const nextUnselected = legs.findIndex((_, idx) => !nextFlightsByLeg[idx]);
    if (nextUnselected !== -1) {
      setActiveLegIndex(nextUnselected);
    } else {
      setView('fare');
    }
  };

  const handleConfirmBooking = (total) => {
    setConfirming(true);
    // Simulate a brief processing delay for realism
    setTimeout(() => {
      const fare = FARE_TIERS.find((f) => f.id === fareId);
      const booking = {
        reference: generateBookingReference(),
        selectedLegs,
        passenger,
        seat,
        fareName: fare.name,
        total,
        bookedAt: new Date().toISOString(),
      };
      addBooking(booking);
      setConfirmedBooking(booking);
      setConfirming(false);
      setView('confirmation');
    }, 700);
  };

  const primaryFlight = selectedLegs[0]?.flight;
  const basePrice = selectedLegs.reduce((sum, l) => sum + l.flight.price, 0);

  const stepBack = () => {
    if (view === 'fare') setView('results');
    else if (view === 'seat') setView('fare');
    else if (view === 'passenger') setView('seat');
    else if (view === 'summary') setView('passenger');
  };

  return (
    <>
      <Navbar onNavigate={(target) => (target === 'home' ? goHome() : setView(target))} view={view} />

      {view === 'home' && <Hero onSearch={handleSearch} />}

      {view === 'results' && searchParams && (
        <SearchResults
          searchParams={searchParams}
          activeLegIndex={activeLegIndex}
          onLegChange={setActiveLegIndex}
          onSelectFlight={handleSelectFlight}
        />
      )}

      {view === 'fare' && primaryFlight && (
        <FlowStep title="Choose your fare" onBack={stepBack}>
          <FareComparison basePrice={basePrice} selectedFareId={fareId} onSelect={setFareId} />
          <div className="flow-continue">
            <button className="btn-primary" onClick={() => setView('seat')}>Continue to seat selection</button>
          </div>
        </FlowStep>
      )}

      {view === 'seat' && primaryFlight && (
        <FlowStep title="Pick your seat" subtitle={`${primaryFlight.airline.name} · ${primaryFlight.flightNumber}`} onBack={stepBack}>
          <SeatMap flightId={primaryFlight.id} selectedSeat={seat} onSelectSeat={setSeat} />
          <div className="flow-continue">
            <button className="btn-primary" onClick={() => setView('passenger')} disabled={!seat}>
              Continue to passenger details
            </button>
          </div>
        </FlowStep>
      )}

      {view === 'passenger' && (
        <FlowStep title="Who's flying?" onBack={stepBack}>
          <PassengerForm initialData={passenger} onSubmit={(data) => { setPassenger(data); setView('summary'); }} />
        </FlowStep>
      )}

      {view === 'summary' && passenger && selectedLegs.length > 0 && (
        <FlowStep title="Review & confirm" onBack={stepBack}>
          <BookingSummary
            selectedLegs={selectedLegs}
            fareId={fareId}
            seat={seat}
            passenger={passenger}
            onConfirm={handleConfirmBooking}
            confirming={confirming}
          />
        </FlowStep>
      )}

      {view === 'confirmation' && confirmedBooking && (
        <Confirmation
          booking={confirmedBooking}
          onViewBookings={() => setView('bookings')}
          onBackHome={goHome}
        />
      )}

      {view === 'bookings' && (
        <BookingHistory bookings={bookings} onStartSearch={goHome} />
      )}

      <Footer />

      <style>{`
        .flow-continue { margin-top: 22px; display: flex; justify-content: flex-end; }
        .flow-continue .btn-primary { padding: 13px 26px; }
      `}</style>
    </>
  );
}

function FlowStep({ title, subtitle, onBack, children }) {
  return (
    <div className="flow-step">
      <div className="container">
        <button className="flow-back" onClick={onBack}>
          <ChevronLeft size={16} /> Back
        </button>
        <div className="flow-heading">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {children}
      </div>

      <style>{`
        .flow-step { padding: 26px 0 70px; }
        .flow-back {
          display: inline-flex; align-items: center; gap: 4px;
          background: none; border: none; color: var(--ink-soft);
          font-weight: 600; font-size: 13.5px; margin-bottom: 14px; padding: 4px 0;
        }
        .flow-back:hover { color: var(--navy-2); }
        .flow-heading { margin-bottom: 22px; }
        .flow-heading h2 { font-size: 24px; }
        .flow-heading p { color: var(--ink-soft); font-size: 14px; margin-top: 4px; }
      `}</style>
    </div>
  );
}
