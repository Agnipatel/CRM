// // File: utils/calculations.js
// // Purpose: Centralized utility functions for ERP fee + EMI calculations

// // Calculate remaining amount
// export function calculateRemaining(total, reg, doj) {
//   return total - (reg + doj);
// }

// // Calculate EMI parts (duration minus 1)
// export function calculateEmiParts(duration) {
//   return duration > 1 ? duration - 1 : 1;
// }

// // Calculate EMI amount
// export function calculateEmi(remaining, emiParts) {
//   if (emiParts <= 0) return 0;
//   return Math.round(remaining / emiParts);
// }

// // Calculate late fine
// export function calculateLateFine(daysLate, finePerDay) {
//   if (daysLate <= 0) return 0;
//   return daysLate * finePerDay;
// }

// // Calculate monthly skip fine
// export function calculateSkipFine(skippedMonths, skipFine) {
//   if (skippedMonths <= 0) return 0;
//   return skippedMonths * skipFine;
// }

// // Full EMI summary generator
// export function generateEmiSummary(total, reg, doj, duration, finePerDay, skipFineRate) {
//   const remaining = calculateRemaining(total, reg, doj);
//   const emiParts = calculateEmiParts(duration);
//   const emiAmount = calculateEmi(remaining, emiParts);

//   return {
//     total,
//     reg,
//     doj,
//     duration,
//     remaining,
//     emiParts,
//     emiAmount,
//     lateFinePerDay: finePerDay,
//     skipFinePerMonth: skipFineRate,
//   };
// }