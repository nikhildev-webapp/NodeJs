const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = 3000;

// Use cookie-parser with no secret (unsigned cookies suffice here)
app.use(cookieParser());

app.get('/', (req, res) => {
  let visits = parseInt(req.cookies.visits) || 0;          // Read existing count :contentReference[oaicite:18]{index=18}
  visits += 1;
  // Set cookie with updated count, expires in 1 day, HttpOnly for safety
  res.cookie('visits', visits, { maxAge: 24 * 60 * 60 * 1000, httpOnly: true });
  res.send(`<h1>You have visited ${visits} times.</h1>`);
});

app.get('/reset', (req, res) => {
  // Clear the cookie by setting expiration to past date
  res.cookie('visits', 0, { maxAge: 0 });
  res.send(`<h1>Visit count reset.</h1>`);
});

app.listen(PORT, () => {
  console.log(`Visit-Counter running at http://localhost:${PORT}`);
});
