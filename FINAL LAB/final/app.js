require("dotenv").config();
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");
const flash = require("connect-flash");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// CSS and images
app.use(express.static(path.join(__dirname, "public")));

// reads form data into req.body
app.use(express.urlencoded({ extended: false }));

// session: remembers the admin between requests
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true } // browser JavaScript cannot read the cookie
  })
);
app.use(flash()); // one-time messages (needs session, so it comes after it)

// values every view can use
app.use(function (req, res, next) {
  res.locals.isAdmin = req.session.isAdmin === true;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

// routes
app.use("/admin", require("./routes/admin"));
app.use("/", require("./routes/products"));

// 404: no route above matched this URL
app.use(function (req, res) {
  res.status(404).render("404", { title: "Page not found", message: "Page not found" });
});

// error handler: 4 parameters, registered last
app.use(function (err, req, res, next) {
  console.error(err); // details only in the terminal
  res.status(500).render("500", { title: "Something went wrong" });
});

// connect to MongoDB first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(function () {
    console.log("Connected to MongoDB");
    app.listen(PORT, function () {
      console.log("Server running at http://localhost:" + PORT);
    });
  })
  .catch(function (err) {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1); // stop the program
  });
