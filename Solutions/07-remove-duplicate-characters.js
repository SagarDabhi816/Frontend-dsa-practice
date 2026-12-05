function removeDuplicate(str) {
  let final = "";

  for (let char of str.toLowerCase()) {
    if (!final.includes(char)) {
      final += char;
    }
  }
  return final;
}

console.log(removeDuplicate("Sagagsarro"));
