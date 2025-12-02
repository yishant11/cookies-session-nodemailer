// const express = require("express");
// const app = express();
// const port = 3000;

// app.set("view engine", "ejs");

// app.use(express.urlencoded({ extended: true }));

// app.get("/login", (req, res) => {
//   res.render("login");
// });

// app.post("/profile", (req, res) => {
//   res.setHeader("Set-Cookie", "login=true");
//   res.setHeader("Set-Cookie", "username=" + req.body.username);
//   res.render("profile");
// });

// app.get("/", (req, res) => {
//   let cookiesdata = req.get("cookie");

//   cookiesdata = cookiesdata.split(";");

//   cookiesdata = cookiesdata[1].split("=");
//   console.log(cookiesdata[1]);
//   res.render("home", { username: cookiesdata[1] });
// });

// app.post("/post", (req, res) => {
//   res.send("POST request to the homepage");
// });

// app.listen(port, () => {
//   console.log(`Example app listening at http://localhost:${port}`);
// });

//express-session

const express = require("express");
const app = express();
const port = 3000;

const session = require("express-session");
app.use(session({ secret: "secret", resave: true, saveUninitialized: true }));
app.use(express.urlencoded({ extended: true }));

app.get("/login", (req, res) => {
  res.render("login");
});

app.post("/profile", (req, res) => {
  req.session.data = req.body;
  console.log(req.session.data);

  res.render("profile");
});

app.listen(port, () => {
  console.log(`My Express app is listening at http://localhost:${port}`);
});
app.listen;
