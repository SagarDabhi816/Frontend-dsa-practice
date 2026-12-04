function secondHighest(arr) {
  let highest = -Infinity;
  let secondHighest = -Infinity;
  let index = -1;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > highest) {
      secondHighest = highest;
      highest = arr[i];
      index = -1;
    } else if (arr[i] > secondHighest && arr[i] < highest) {
      secondHighest = arr[i];
      index = i;
    }
  }

  if (secondHighest === -Infinity) {
    return null;
  }

  // Find the index of the second-highest value
  return {
    value: secondHighest,
    index: arr.lastIndexOf(secondHighest)
  };
}

console.log(secondHighest([10, 5, 8, 20, 15]));
// { value: 15, index: 4 }

console.log(secondHighest([4, 9, 2, 9, 7]));
// { value: 7, index: 4 }

console.log(secondHighest([5, 5, 5, 3]));
// { value: 3, index: 3 }

console.log(secondHighest([5, 5, 5]));
// null