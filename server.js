import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// POST /api – formats Mentimeter JSON
app.post("/api", (req, res) => {
  const data = req.body;
  if (!data.slide_deck?.slides) {
    return res.status(400).json({ error: "Invalid Mentimeter JSON" });
  }

  let qNumber = 1;
  const formatted = [];
  data.slide_deck.slides.forEach(slide => {
    slide.interactive_contents?.forEach(content => {
      if (content.choices?.length) {
        formatted.push({
          number: qNumber++,
          title: slide.title || `Jautājums ${qNumber}`,
          choices: content.choices.map((c, i) => ({
            letter: String.fromCharCode(65 + i),
            text: c.title
          }))
        });
      }
    });
  });

  res.json(formatted);
});

// GET root – optional (show a welcome)
app.get("/", (req, res) => {
  res.send("✅ Mentimeter API is running!");
});

// Render requires process.env.PORT
app.listen(process.env.PORT || 3000, () =>
  console.log("✅ Server running on port", process.env.PORT || 3000)
);
