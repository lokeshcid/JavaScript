// fetch("https://api.github.com/users")
//   .then(response => {
//     console.log("Users recieved")
//     return response.json()})
//   .then(response => console.log(response))
// fetch("https://api.githubadsad.com/users") //this will reject
// fetch("https://api.github.com/usersdfsadfdfas") //this will not reject as the error code is 404 for handeling that we will use !response.ok
fetch("https://api.github.com/users")
  .then(response => {
    if (!response.ok)  throw new Error("Data is not present in the server");
    console.log("Users recieved")
    return response.json()})
  .then(response => {
    const parent = document.getElementById("first");
    const image = document.createElement('img'); 
    image.src = response[0].avatar_url;
    parent.append(image);
  })
  .catch(error => {
    console.log("Users not recieved")
    const parent = document.getElementById("first");
    parent.textContent = error.message;
  });