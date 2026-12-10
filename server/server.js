const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "https://838aa8298658358e2234101a0dacf63d@o4512579525083136.ingest.us.sentry.io/4512579557457920",
});

require('dotenv').config();

const express = require('express');

const { sessionValidator } = require('./modules/sessionValidator.js')

const authRouter = require('./routes/auth.router.js');
const evalsRouter = require('./routes/evals.router.js');
const speechesRouter = require('./routes/speeches.router.js');
const usersRouter = require('./routes/users.router.js');

const app = express();

const PORT = process.env.PORT || 5001;

app.use(express.static('build'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(sessionValidator);

app.use('/api/auth', authRouter);
app.use('/api/evals', evalsRouter);
app.use('/api/speeches', speechesRouter);
app.use('/api/users', usersRouter);
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

// Listen Server & Port
app.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);
});
