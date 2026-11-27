"use client";

import { useState } from "react";
import api from "@/services/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/api/blogs/newsletter/subscribe/",
        {
          email: email.trim(),
        }
      );

      setMessage(response.data.message);
      setEmail("");
    } catch (error) {
      console.error("Newsletter subscription failed:", error);

      if (error.response?.data?.email) {
        setError(error.response.data.email[0]);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sidebar-card newsletter-card">

      <div className="newsletter-icon">
        ✉
      </div>

      <h3>
        Get the latest insights
      </h3>

      <p>
        Subscribe to receive new articles,
        career tips and learning resources.
      </p>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={loading}
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading ? "Subscribing..." : "Subscribe"}
        </button>

      </form>

      {message && (
        <p className="newsletter-success">
          {message}
        </p>
      )}

      {error && (
        <p className="newsletter-error">
          {error}
        </p>
      )}

      <small>
        No spam. Unsubscribe anytime.
      </small>

    </div>
  );
}