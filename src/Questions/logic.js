
export const processData = (inputArray, inputString) => {
  return {
    unique: [...new Set(inputArray)], // Q1: Remove duplicates numbers from array

    reversed: inputString.split('').reverse().join(''), // Q2: Reverse string
    
    evens: inputArray.filter(n => n % 2 === 0), // Q3: Even/odd numbers from arrays
    
    largest: Math.max(...inputArray), // Q4: Find largest number from array 
    
    vowels: (inputString.match(/[aeiou]/gi) || []).length, // Q5: Check vowel from variable how many vowels are there ?
    
    capitalized: inputString.charAt(0).toUpperCase() + inputString.slice(1), // Q6: Capitalize First Letter
    
    noFalsy: inputArray.filter(Boolean), // Q7: Remove falsy values from arrays
    
    sum: inputArray.reduce((acc, curr) => acc + Number(curr), 0), // Q8: Sum
    
    // Q9: Find Missing Number 
    missing: (() => {
      const sorted = [...new Set(inputArray)].sort((a, b) => a - b);
      for (let i = 0; i < sorted.length - 1; i++) {
        if (sorted[i + 1] !== sorted[i] + 1) return sorted[i] + 1;
      }
      return "None";
    })()
  };
};