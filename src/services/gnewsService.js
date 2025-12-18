import axios from "axios";
import slugify from "slugify";

export const fetchGNews = async () => {
  const response = await axios.get("https://gnews.io/api/v4/top-headlines", {
    params: {
      token: process.env.GNEWS_API_KEY,
      country: "in",
      lang: "en",
      max: 5
    }
  });

  return response.data.articles.map(article => ({
    title: article.title,
    slug: slugify(article.title, { lower: true }),
    rawSummary: article.description,
    image: article.image,
    source: article.source.name,
    sourceUrl: article.url,
    publishedAt: article.publishedAt
  }));
};
