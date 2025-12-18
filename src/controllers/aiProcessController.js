import News from "../models/News.js";
import { generateSummary } from "../services/aiSummarizer.js";

export const processAI = async (req, res) => {
  const pendingNews = await News.find({
    aiSummary: { $exists: false },
    rawSummary: { $ne: null }
  }).limit(5);
  let processed = 0;
  for (const news of pendingNews) {
    const aiSummary = await generateSummary({
      title: news.title,
      rawSummary: news.rawSummary
    });

    news.aiSummary = aiSummary;
    news.status = "draft";
    await news.save();
    processed++;
  }

  res.json({ success: true, processed });
};

export const summarizeCustomContent = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, message: "Content is required" });
    }

    const aiSummary = await generateSummary({
      title: title || "Submitted Content",
      rawSummary: content
    });

    res.json({ success: true, summary: aiSummary });
  } catch (error) {
    console.error("Error generating summary:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getOrGenerateSummary = async (req, res) => {
  try {
    const { id } = req.params;

    const news = await News.findById(id);
    if (!news) {
      return res.status(404).json({ success: false, message: "News not found" });
    }

    if (news.aiSummary) {
      return res.json({ success: true, summary: news.aiSummary, source: "database" });
    }

    const aiSummary = await generateSummary({
      title: news.title,
      rawSummary: news.rawSummary || ""
    });

    news.aiSummary = aiSummary;
    await news.save();

    res.json({ success: true, summary: aiSummary, source: "ai_generated" });
  } catch (error) {
    console.error("Error processing summary request:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
