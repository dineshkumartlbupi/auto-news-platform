import express from "express";
import axios from "axios";
import slugify from "slugify";
import News from "../models/News.js";

const router = express.Router();

router.get("/auto-push-news", async (req, res) => {
  try {
    const response = await axios.get(
      "https://gnews.io/api/v4/top-headlines",
      {
        params: {
          country: "in",
          lang: "en",
          max: 5,
          apikey: process.env.GNEWS_API_KEY
        }
      }
    );

    let savedCount = 0;
    const insertedNews = [];

    for (const article of response.data.articles) {
      const slug = slugify(article.title, { lower: true, strict: true });

      const exists = await News.findOne({ slug });
      if (exists) continue;

      const newNews = await News.create({
        title: article.title,
        slug,
        rawSummary: article.description,
        image: article.image,
        source: article.source.name,
        sourceUrl: article.url,
        publishedAt: article.publishedAt
      });

      insertedNews.push(newNews);
      savedCount++;
    }

    res.json({
      success: true,
      saved: savedCount,
      news: insertedNews
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error.message });
  }
});

// Fetch all saved news
router.get("/all-news", async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json({ success: true, count: news.length, news });
  } catch (error) {
    console.error("Error fetching news:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

export default router;
