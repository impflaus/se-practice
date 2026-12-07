
import { validateInputs } from './validation.js';

export function checkSeats(requestedSeats, remainingSeats, eventOpen) {
  const error = validateInputs(requestedSeats, remainingSeats);

  if (error) {
    return error;
  }

  if (eventOpen !== true) {
    return {
      isAvailable: false,
      reasonCode: 'event_closed',
      message: 'Event registration is closed.'
    };
  }

  if (requestedSeats > remainingSeats) {
    return {
      isAvailable: false,
      reasonCode: 'insufficient_seats',
      message: 'Not enough seats available.'
    };
  }

  return {
    isAvailable: true,
    reasonCode: 'available',
    message: 'Seats are available.'
  };
}
