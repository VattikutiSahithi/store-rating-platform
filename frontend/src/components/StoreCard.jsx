import React from "react";
import RatingForm from "./RatingForm";

const StoreCard = ({ store, user, onRatingUpdate }) => {
  const userRatingObj = store.Ratings?.find(r => r.userId === user?.id);
  const userRating = userRatingObj?.rating;

  const avgRating = store.Ratings?.length
    ? (store.Ratings.reduce((sum, r) => sum + r.rating, 0) / store.Ratings.length).toFixed(1)
    : "N/A";

  return (
    <div className="store-card" style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "8px",
      background: "#1a1a1a",
      color: "#fff"
    }}>
      <h3>{store.name}</h3>
      <p>Address: {store.address}</p>
      <p>Average Rating: {avgRating}</p>
      {user?.role === "user" && (
        <RatingForm
          store={store}
          userRating={userRating}
          onRatingUpdate={onRatingUpdate}
        />
      )}
    </div>
  );
};

export default StoreCard;
