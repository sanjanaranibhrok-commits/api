// console.log(__dirname)
// console.log(__filename)




const url = require("url");

const myUrl = "https://example.com/product?id=10&name=pen";

const data = url.parse(myUrl, true);
console.log(data)
 console.log(data.hostname);
 console.log(data.pathname);
 console.log(data.query.id);
 console.log(data.query.name);




// const fs = require("fs");

// fs.writeFile("data.js", "Hello Nikhil", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("File created successfully");
//   }
// });

// fs.appendFile("data.txt", "\nHello Nikhil", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("Data added successfully");
//   }
// });

// fs.readFile("data.txt", "utf8", (err, data) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(data);
//   }
// });
// fs.unlink("data.txt", (err) => {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log("File deleted successfully");
//   }
// });