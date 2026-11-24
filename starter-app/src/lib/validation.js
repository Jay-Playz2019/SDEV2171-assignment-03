// Validation for the Gig Entry form, from Assignment 2.

// Done for you: true when `text` is a real calendar date written as YYYY-MM-DD.
// isValidDate('2026-02-10') is true. isValidDate('2026-02-30') and isValidDate('Feb 10') are false.
export function isValidDate(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    return false;
  }

  const [year, month, day] = text.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));

  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

// Done for you: today's date as YYYY-MM-DD, in the device's time zone.
export function todayDate() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// Checks the form values and returns one error message per invalid field, for example
// { title: 'Enter a title.' }. Returns an empty object {} when every field is valid.
//
// `draft` holds the form's current values. Text fields are strings, exactly as typed:
//   { date, title, category, value, rating, notes }
export function validateGig(draft) {
  const errors = {};

  if (!isValidDate(draft.date.trim())) {
    errors.date = 'Enter a date as YYYY-MM-DD.';
  }

  if (draft.title.trim() === '') {
    errors.title = 'Enter a title.';
  }

  if (draft.category === '') {
    errors.category = 'Choose a category.';
  }

  const amount = Number(draft.value);
  if (draft.value.trim() === '' || Number.isNaN(amount) || amount < 0) {
    errors.value = 'Enter an amount of 0 or more.';
  }

  if (draft.rating === '') {
    errors.rating = 'Choose a rating.';
  }

  return errors;
}
