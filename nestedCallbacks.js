function firstTask(callback) {
  console.log("First task started...");
  setTimeout(() => {
    console.log("First task done.");
    callback(); // calling the next callback
  }, 2000);
}

function secondTask(callback) {
  console.log("Second task started...");
  setTimeout(() => {
    console.log("Second task done.");
    callback(); // calling the next callback
  }, 1000);
}

function thirdTask() {
  console.log("Third task started and done!");
}
// firstTask(secondTask(thirdTask)); //will throw error because secondTask is imediately invoked
// Nesting callbacks
// firstTask(() => {
//   secondTask(() => {
//     thirdTask();
//   });
// });
