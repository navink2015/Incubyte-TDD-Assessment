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
  let delimiter = ',';
  let numberString = numbers;
  if(numbers.startsWith('//')){
    const delimiterEndIndex = numbers.indexOf('\n');
     delimiter = numbers.substring(2, delimiterEndIndex);
     numberString = numbers.substring(delimiterEndIndex + 1);    
  }
   const escapedDelimiter = delimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
   const regex = new RegExp(escapedDelimiter, 'g');
  return numberString
    .replace(regex, ',')
    .split(/,|\n|;/)
    .reduce((sum, num) => sum + parseInt(num), 0);
}

module.exports = { add };

