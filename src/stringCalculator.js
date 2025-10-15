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
  const numArray = numberString
    .replace(regex, ',')
    .replace(/\n/g, ',')
    .split(',');
  
  const negativeNumbers = numArray
    .map(num => parseInt(num))
    .filter(num => num < 0);
  
  if (negativeNumbers.length > 0) {
    throw new Error(`negative numbers not allowed ${negativeNumbers.join(', ')}`);
  }
  
  return numArray.reduce((sum, num) => sum + parseInt(num), 0);
}

module.exports = { add };

