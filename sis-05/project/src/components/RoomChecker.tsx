import React, { useState } from 'react';
import { checkAvailability, FIXED_BOOKINGS } from '../utils/availability';
import type { AvailabilityResult } from '../utils/availability';

export const RoomChecker: React.FC = () => {
  const [now, setNow] = useState<string>('09:00');
  const [start, setStart] = useState<string>('11:30');
  const [durationMinutes, setDurationMinutes] = useState<number>(60);
  const [roomBlocked, setRoomBlocked] = useState<boolean>(false);

  const result: AvailabilityResult = checkAvailability({
    start,
    durationMinutes,
    roomBlocked,
    now,
    bookings: FIXED_BOOKINGS,
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Smart Campus Room Checker</h1>
        <p style={styles.subtitle}>Room: <strong>Room A-101</strong></p>
      </header>

      <section style={styles.card}>
        <h2 style={styles.sectionTitle}>Existing Bookings (Immutable)</h2>
        <ul style={styles.bookingList}>
          {FIXED_BOOKINGS.map((b) => (
            <li key={b.id} style={styles.bookingItem}>
              <span>{b.id}</span>
              <span>{b.start} – {b.end}</span>
            </li>
          ))}
        </ul>
      </section>

      <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
        <div style={styles.fieldGroup}>
          <label htmlFor="now-input" style={styles.label}>Current Time (now)</label>
          <input
            id="now-input"
            type="time"
            value={now}
            onChange={(e) => setNow(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="start-input" style={styles.label}>Start Time</label>
          <input
            id="start-input"
            type="time"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            style={styles.input}
          />
        </div>

        <div style={styles.fieldGroup}>
          <label htmlFor="duration-input" style={styles.label}>Duration (minutes)</label>
          <input
            id="duration-input"
            type="number"
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(Number(e.target.value))}
            style={styles.input}
          />
        </div>

        <div style={styles.checkboxGroup}>
          <input
            id="blocked-checkbox"
            type="checkbox"
            checked={roomBlocked}
            onChange={(e) => setRoomBlocked(e.target.checked)}
            style={styles.checkbox}
          />
          <label htmlFor="blocked-checkbox" style={styles.label}>Block Room</label>
        </div>
      </form>

      <section
        style={{
          ...styles.resultCard,
          borderColor: result.isAvailable ? '#10B981' : '#EF4444',
          backgroundColor: result.isAvailable ? '#F0FDF4' : '#FEF2F2',
        }}
      >
        <h2 style={styles.sectionTitle}>Status</h2>
        <p style={{ ...styles.statusText, color: result.isAvailable ? '#047857' : '#B91C1C' }}>
          {result.isAvailable ? 'AVAILABLE' : 'UNAVAILABLE'}
        </p>
        <div style={styles.resultDetails}>
          <p><strong>Reason Code:</strong> <code>{result.reasonCode}</code></p>
          <p><strong>Details:</strong> {result.message}</p>
        </div>
      </section>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    maxWidth: '640px',
    margin: '0 auto',
    padding: '1.5rem',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    boxSizing: 'border-box',
  },
  header: { marginBottom: '1.5rem' },
  title: { fontSize: '1.5rem', margin: 0 },
  subtitle: { margin: '0.25rem 0 0 0', color: '#4B5563' },
  card: {
    backgroundColor: '#F9FAFB',
    padding: '1rem',
    borderRadius: '8px',
    border: '1px solid #E5E7EB',
    marginBottom: '1.5rem',
  },
  sectionTitle: { fontSize: '1rem', marginTop: 0, marginBottom: '0.5rem' },
  bookingList: { listStyle: 'none', padding: 0, margin: 0 },
  bookingItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '0.375rem 0',
    borderBottom: '1px solid #E5E7EB',
    fontSize: '0.9rem',
  },
  form: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  checkboxGroup: { display: 'flex', alignItems: 'center', gap: '0.5rem', gridColumn: '1 / -1' },
  label: { fontSize: '0.875rem', fontWeight: 600, color: '#374151' },
  input: {
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #D1D5DB',
    fontSize: '1rem',
    width: '100%',
    boxSizing: 'border-box',
  },
  checkbox: { width: '1.2rem', height: '1.2rem', cursor: 'pointer' },
  resultCard: {
    padding: '1.25rem',
    borderRadius: '8px',
    borderWidth: '2px',
    borderStyle: 'solid',
  },
  statusText: { fontSize: '1.25rem', fontWeight: 'bold', margin: '0.25rem 0' },
  resultDetails: { fontSize: '0.9rem', color: '#1F2937' },
};