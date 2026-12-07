
export function validateInputs(requestedSeats, remainingSeats) {
  if (
    !Number.isInteger(requestedSeats) ||
    requestedSeats < 1 ||
    requestedSeats > 4
  ) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_request',
      message: 'Choose 1 to 4 whole seats.'
    };
  }

  if (
    !Number.isInteger(remainingSeats) ||
    remainingSeats < 0 ||
    remainingSeats > 100
  ) {
    return {
      isAvailable: false,
      reasonCode: 'invalid_capacity',
      message: 'Enter 0 to 100 whole remaining seats.'
    };
  }

  return null;
}
