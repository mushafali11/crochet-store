// env.js must be imported first: it validates the configuration and
// stops the process immediately if anything is wrong.
import { env } from './config/env.js';
import app from './app.js';

app.listen(env.PORT, () => {
  console.log(`crocuscrochet API running on http://localhost:${env.PORT} (${env.NODE_ENV})`);
});