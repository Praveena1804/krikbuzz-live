import "dotenv/config";
import app from "./app";
import { connectToDatabase } from "./database/connection";

const port = Number(process.env.PORT ?? 4000);

app.listen(port, () => {
  console.log(`Krikbuzz Live API listening on port ${port}`);
});

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("MONGODB_URI is not set; database-backed features are unavailable.");
} else {
  void connectToDatabase(mongoUri)
    .then(() => {
      console.log("Connected to MongoDB.");
    })
    .catch((error: unknown) => {
      console.error("MongoDB connection failed; the API is live but not ready.", error);
    });
}

