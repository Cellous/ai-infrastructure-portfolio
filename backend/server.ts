import express from "express";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "ai-runtime" });
});

app.post("/infer", (req, res) => {
  const { input } = req.body;
  res.json({
    output: `Processed: ${input}`,
    timestamp: new Date().toISOString()
  });
});

app.listen(8080, () => {
  console.log("AI runtime service running on port 8080");
});
