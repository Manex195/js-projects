// const promise = new Promise((resolve, reject) => {
//   const allWentWell = false;

//   if (allWentWell) {
//     resolve("All things went well!");
//   } else {
//     reject("Something is wrong!");
//   }
// });

const promise = new Promise((resolve, reject) => {
  const randomNumber = Math.floor(Math.random() * 10);

  setTimeout(() => {
    if (randomNumber < 4) {
      resolve("Well Done! You guessed right.")
    } else {
      reject("☹️! You guessed wrong.")
    }
  }, 2000);
});

console.log(promise)