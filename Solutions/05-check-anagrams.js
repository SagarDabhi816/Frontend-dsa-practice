function checkAnagrams(str1, str2) {
  let str1Frequency = {};
  let str2Frequency = {};

  for (let char of str1.toLowerCase()) {
    str1Frequency[char] = (str1Frequency[char] || 0) + 1;
  }
  for (let char of str2.toLowerCase()) {
    str2Frequency[char] = (str2Frequency[char] || 0) + 1;
  }

  for (let char in str1Frequency) {
    if (str1Frequency[char] !== str2Frequency[char]) {
      return false;
    } else {
      return true;
    }
  }
}
console.log(checkAnagrams("sagar", "ragsa"));

// Simplest approch
// function checkAnagrams(str1, str2) {
//   console.log(
//     str1.split("").sort().join("") === str2.split("").sort().join(""),
//   );
// }

// checkAnagrams("listen", "silent");
