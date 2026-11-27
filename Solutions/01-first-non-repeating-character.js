function firstNonRepeating(str) {
  const frequency = {};

  // Step 1: Count every character
  for (let char of str.toLowerCase()) {
    frequency[char] = (frequency[char] || 0) + 1;
  }

  // Step 2: Find the first character with count === 1
  for (let char of str.toLowerCase()) {
    if (frequency[char] === 1) {
      return char;
    }
  }
  return null;
}

console.log(firstNonRepeating("aabbcdde")); // "c"
