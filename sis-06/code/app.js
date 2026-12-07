
import { checkSeats } from './logic.js';

const form = document.getElementById('seat-form');
const resultBox = document.getElementById('result');
const status = document.getElementById('status');
const reason = document.getElementById('reason');
const message = document.getElementById('message');
const remainingDisplay = document.getElementById('remaining-display');


function readNumber(id) {
  const value = document.getElementById(id).value.trim();

  if (!/^\d+$/.test(value)) {
    return NaN;
  }

  return Number(value);
}


form.addEventListener('submit', (event) => {
  event.preventDefault();

  const requestedSeats = readNumber('requested');
  const remainingSeats = readNumber('remaining');
  const eventOpen =
    document.getElementById('event-open').value === 'true';

  const result = checkSeats(
    requestedSeats,
    remainingSeats,
    eventOpen
  );

  status.textContent = result.isAvailable
    ? 'AVAILABLE'
    : 'UNAVAILABLE';

  reason.textContent = `Reason Code: ${result.reasonCode}`;
  message.textContent = result.message;

  remainingDisplay.textContent =
    `Remaining Seats: ${document.getElementById('remaining').value}`;

  resultBox.className = result.isAvailable
    ? 'card result available'
    : 'card result unavailable';
});
