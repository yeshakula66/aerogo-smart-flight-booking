export function formatCurrency(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

// Deterministic-ish pseudo-random occupied seat generator, seeded by flight id
// so the same flight always shows the same occupied seats within a session.
export function generateSeatMap(flightId) {
  const rows = 20;
  const cols = ['A', 'B', 'C', 'D', 'E', 'F'];
  let seed = 0;
  for (let i = 0; i < flightId.length; i++) seed += flightId.charCodeAt(i);

  function pseudoRandom(n) {
    const x = Math.sin(seed + n * 37.13) * 10000;
    return x - Math.floor(x);
  }

  const seats = [];
  let counter = 0;
  for (let row = 1; row <= rows; row++) {
    for (const col of cols) {
      counter++;
      const isOccupied = pseudoRandom(counter) < 0.32;
      seats.push({
        id: `${row}${col}`,
        row,
        col,
        occupied: isOccupied,
        isExitRow: row === 1 || row === 12,
      });
    }
  }
  return seats;
}

export function generateBookingReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'AG';
  for (let i = 0; i < 5; i++) {
    ref += chars[Math.floor(Math.random() * chars.length)];
  }
  return ref;
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
