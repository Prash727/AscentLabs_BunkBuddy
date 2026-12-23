// Pure attendance maths: no DOM code here.
// Integer arithmetic (75% = 3/4) avoids rounding errors at the boundary.

function parseCount(text, label) {
  const value = text.trim();
  if (value === "") return { error: `Enter ${label}.` };
  if (value.startsWith("-")) return { error: `${label} can't be negative.` };
  if (!/^\d+$/.test(value) || Number(value) > 100000) {
    return { error: `${label} must be a whole number up to 100000.` };
  }
  return { value: Number(value) };
}

function calculateAttendance(attended, total) {
  if (total === 0) return { error: "No classes held yet, so there is no percentage." };
  if (attended > total) return { error: "Attended classes can't be more than total classes." };

  const surplus = 4 * attended - 3 * total; // zero or more means at least 75%
  return {
    percentage: Math.floor((attended * 10000) / total) / 100, // never rounds up to 75
    canBunk: surplus >= 0 ? Math.floor(surplus / 3) : 0,
    mustAttend: surplus < 0 ? -surplus : 0,
  };
}

if (typeof module !== "undefined") module.exports = { parseCount, calculateAttendance };
