import app from './app.js';

// Render injects PORT in production; 5000 is the local default.
// Step 2.3 replaces this with validated environment configuration.
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`crocuscrochet API running on http://localhost:${PORT}`);
});