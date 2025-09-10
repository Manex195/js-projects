// const promise = new Promise((resolve, reject) => {
//   const randomNumber = Math.floor(Math.random() * 10);

//   setTimeout(() => {
//     if (randomNumber < 4) {
//       resolve("Well Done! You guessed right.")
//     } else {
//       reject("☹️! You guessed wrong.")
//     }
//   }, 2000);
// });

// promise.then((value) => {
//   console.log(value);
// }).catch((error) => {
//   console.log(error);
// });

// const new_promise_1 = new Promise((resolve, reject) => {
//   resolve("Well done! Promise 1 resolved.");
// });

// const new_promise_2 = new Promise((resolve, reject) => {
//   resolve("Well done! Promise 2 resolved.");
// });

// const new_promise_3 = new Promise((resolve, reject) => {
//   reject("Unlucky! Rejected");
// });

// new_promise_1.then(
//   (value) => {
//     console.log(value);
//     return new_promise_2;
//   }
// ).then((value) => {
//   console.log(value);
//   return new_promise_3;
// }).catch((error) => {
//   console.log(error);
// })

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 1 resolved!");
  }, 2000);
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Promise 2 rejected!");
  }, 1500);
});

Promise.all([promise1, promise2])
.then(data => { console.log(data[0], data[1]); })
.catch(error => console.log(error));