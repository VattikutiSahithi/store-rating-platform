import React, { useState, useEffect } from "react";
import { rateStore } from "../services/storeService";

const RatingForm = ({ store, userRating, onRatingUpdate }) => {
  const [rating, setRating] = useState(userRating || 0);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) return alert("Rating must be 1-5");
    setSubmitting(true);
    try {
      await rateStore(store.id, rating);
      onRatingUpdate(store.id, rating);
      alert("Rating submitted successfully!");
    } catch (err) {
      alert("Failed to submit rating: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "10px" }}>
      <input
        type="number"
        min="1"
        max="5"
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        disabled={submitting}
      />
      <button type="submit" disabled={submitting} style={{ marginLeft: "5px" }}>
        {userRating ? "Update" : "Submit"}
      </button>
    </form>
  );
};

export default RatingForm;
