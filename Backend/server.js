import express from "express";

const app = express();


// app.use(express.static('dist'))
// app.get("/", (req, res) => {
//   res.send("Hello world");
// });



app.get("/api/jocks", (req, res) => {
  const jocks = [
    { id: 1, title: "A jocks", content: "This is a jock content" },
    { id: 2, title: "A jocks", content: "This is a jock content" },
    { id: 3, title: "A jocks", content: "This is a jock content" },
    { id: 4, title: "A jocks", content: "This is a jock content" },
    { id: 5, title: "A jocks", content: "This is a jock content" },
  ];
  res.send(jocks)
});
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
