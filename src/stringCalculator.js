// String Calculator - TDD Kata

/**
 * Adds numbers from a comma-separated string
 * @param {string} numbers - Comma-separated numbers
 * @returns {number} Sum of the numbers
 */
function add(numbers) {
  if (numbers === "") {
    return 0;
  }
  
  return numbers
    .split(/,|\n/)
    .reduce((sum, num) => sum + parseInt(num), 0);
}

module.exports = { add };

