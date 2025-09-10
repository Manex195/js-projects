// Promises / Async-Await

const preHeatOven = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const preHeatOven = true;
      if (preHeatOven) {
        resolve("Preheat oven to 180deg");
      } else {
        reject("Failed task One");
      }
    }, 1000);
  });
};

const addSugarAndChochoChips = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const addChocho = true;
      if (addChocho) {
        resolve("Place butter and chocholate chips, stir until melted and smooth.");
      } else {
        reject("Failed task");
      }
    }, 1000);
  });
};

const addFlourCocoaAndSalt = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const addSaltFlour = true;
      if (addSaltFlour) {
        resolve("Add flour, coco and salt and stir until smooth");
      } else {
        reject("Failed task");
      }
    }, 1000);
  });
};

const bakeMixture = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const bakeMixture = false;
      if (bakeMixture) {
        resolve("Bake mixture 24 minutes.");
      } else {
        reject("Failed task bakeMixture");
      }
    }, 1000);
  });
};

const bakeChocholateBrownies = async() => {

  try {
    const taskOne = await preHeatOven();
    console.log(taskOne);
    const taskTwo = await addSugarAndChochoChips();
    console.log(taskTwo);
    const taskThree = await addFlourCocoaAndSalt();
    console.log(taskThree);

    const taskFour = await bakeMixture();
    console.log(taskFour);

    console.log("Enjoy your perfect brownies chocolate!");
  } catch(error) {
    console.log(error);
  }
};

bakeChocholateBrownies();

