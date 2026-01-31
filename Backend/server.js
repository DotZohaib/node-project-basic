import express from "express";
import cors from "cors";

const app = express();
const PORT = 8000;

// ✅ CORS middleware (YEH LINE SAB SE IMPORTANT HAI)
app.use(cors({
  origin: "http://localhost:3000", // Next.js frontend
  methods: ["GET"],
}));

app.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      joke: "Why don't scientists trust atoms? Because they make up everything!"
    },
    {
      id: 2,
      joke: "Why did the math book look sad? Because it had too many problems."
    },
    {
      id: 3,
      joke: "Why did the scarecrow win an award? Because he was outstanding in his field!"
    }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
