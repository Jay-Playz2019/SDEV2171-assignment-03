// Metrics calculated from an array of gig records. Every function returns a plain value, and
// the Gig Metrics screen formats it for display. Each one works for an empty array.

export function countGigs(records) {
  return records.length;
}

// The sum of every record's `value`. 0 for an empty array.
export function totalEarnings(records) {
  return records.reduce((total, record) => total + record.value, 0);
}

// The average of every record's `rating`. 0 for an empty array.
export function averageRating(records) {
  if (records.length === 0) return 0;
  return records.reduce((total, record) => total + record.rating, 0) / records.length;
}

// The `category` that appears in the most records. '' for an empty array.
export function mostCommonCategory(records) {
  const counts = records.reduce((tally, record) => {
    tally[record.category] = (tally[record.category] ?? 0) + 1;
    return tally;
  }, {});

  let topCategory = '';
  for (const [category, count] of Object.entries(counts)) {
    if (topCategory === '' || count > counts[topCategory]) topCategory = category;
  }
  return topCategory;
}

// The whole record with the highest `value`. null for an empty array.
export function highestValueGig(records) {
  return records.reduce((best, record) => (best === null || record.value > best.value ? record : best), null);
}

// Optional: average earnings per hour, using `details.durationMinutes`.
// Records without a duration are skipped. 0 if no record has one.
export function earningsPerHour(records) {
  const timed = records.filter((record) => record.details?.durationMinutes > 0);
  const minutes = timed.reduce((total, record) => total + record.details.durationMinutes, 0);
  if (minutes === 0) return 0;
  return totalEarnings(timed) / (minutes / 60);
}
