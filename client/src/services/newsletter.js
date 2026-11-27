import api from "./api";

export const getNewsletterArticles = (params = {}) =>
  api.get("/api/newsletter/articles/", { params });

export const getFeaturedNewsletter = () =>
  api.get("/api/newsletter/articles/featured/");

export const getNewsletterCategories = () =>
  api.get("/api/newsletter/categories/");

export const getNewsletterArticle = (slug) =>
  api.get(`/api/newsletter/articles/${encodeURIComponent(slug)}/`);

export const subscribeToNewsletter = (email) =>
  api.post("/api/newsletter/subscribe/", { email });
