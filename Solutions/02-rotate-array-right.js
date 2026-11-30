// Left Rotation
// function rotateArray(num) {
//   let arr = [5, 10, 15, 20];

//   for (let i = 0; i < num; i++) {
//     arr.push(arr[i]);
//   }

//   arr.splice(0, num);
//   return arr;
// }
// console.log(rotateArray(3));


// Right Rotation
// function rotateArray(num) {
//   let arr = [10, 20, 30, 40, 50];
//   for (i = 1; i <= num; i++) {
//       arr.unshift(arr[arr.length - i]);
//   }
// //   arr.splice(arr.length - num, num);
//   return arr;
// }

// console.log("Final",rotateArray(2));


// Simplest approch
// function rotateArray(num) {
//   let arr = [10, 20, 30, 40, 50];

//   for (let i = 0; i < num; i++) {
//     arr.unshift(arr.pop());
//   }

//   return arr;
// }

// console.log(rotateArray(2)); // [40, 50, 10, 20, 30]