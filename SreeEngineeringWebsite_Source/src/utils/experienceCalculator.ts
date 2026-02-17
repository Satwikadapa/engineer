// Calculate years of experience dynamically
export const calculateYearsOfExperience = (startYear: number = 2020): number => {
  const currentYear = new Date().getFullYear();
  return currentYear - startYear;
};

// Get formatted years string (e.g., "5+", "6+", etc.)
export const getFormattedYears = (startYear: number = 2020): string => {
  const years = calculateYearsOfExperience(startYear);
  return `${years}+`;
}; 