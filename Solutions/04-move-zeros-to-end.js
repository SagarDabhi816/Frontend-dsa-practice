function MoveZero(arr) {
  let indexes = [];
  for (i = 0; i <= arr.length; i++) {
    if (arr[i] === 0) {
      indexes.push(i);
      arr.splice(i, 1);
      i--;
    }
  }
  for (j = 1; j <= indexes.length; j++) {
    arr.push(0);
  }
  console.log(arr);
}

MoveZero([0, 0, 1, 0, 0, 2, 3, 0]);
