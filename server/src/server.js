import "dotenv/config"; // doit rester en premier : app.js lit process.env à l'import
import app from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Bloom 22 API running on port ${PORT}`);
});
