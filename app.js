"use strict";


const express = require("express");
const session = require("express-session");
const expressLayout = require("express-ejs-layouts");
const fileUpload = require("express-fileupload");
const flash = require("connect-flash");
const cookieParser = require("cookie-parser"); // to enable storing sessions (login and logout)
const helmet = require("helmet");
const methodOverride = require("method-override"); // required to enable the use of "PUT" for updating data, and "DELETE" for deleting data from the database

// imported routes
const adminRouter = require("./server/routers/adminRouter");
const pagesRouter = require("./server/routers/pagesRouter");

const connectDB = require("./server/config/database");

const app = express();
const PORT = process.env.PORT || 4000;

connectDB();

app.use(helmet());
app.use(cookieParser("Authorization"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method")); // override called here to enable "PUT" and "DELETE" methods
app.use(fileUpload());

app.use( express.static("public") );

app.use(expressLayout);
app.set("layout", "./layouts/main");
app.set("view engine", "ejs"); 

// express-session middleware
app.use(session( {
  secret: process.env.SESSION_SECRET, // to sign the session ID cookie
  cookie: { maxAge: 60000 * 60 * 24 * 7}, // 1 week
  resave: true,
  saveUninitialized: true
} ) );

app.use(flash()); // flash messages middleware

// store flash message for views
app.use(function (request, response, next) {
  response.locals.successMessage = request.flash("successMessage");
  response.locals.errorMessage = request.flash("errorMessage");
  next();
} );

app.use("/", adminRouter);
app.use("/", pagesRouter);

app.listen( PORT, () => console.log(`Port ${PORT} is in business!`) );