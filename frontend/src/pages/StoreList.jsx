import React, { useEffect, useState } from "react";
import { getStores } from "../services/storeService";
import StoreCard from "../components/StoreCard";
import { useAuth } from "../context/AuthContext";

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  const fetchStores = async () => {
    setLoading(true);
    try {
      const data = await getStores();
      setStores(data);
    } catch (err) {
      setError("Failed to load stores.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStores();
  }, []);

  const handleRatingUpdate = (storeId, rating) => {
    setStores(prev =>
      prev.map(s => {
        if (s.id === storeId) {
          const existing = s.Ratings?.find(r => r.userId === user.id);
          if (existing) {
            existing.rating = rating;
          } else {
            s.Ratings = [...(s.Ratings || []), { userId: user.id, rating }];
          }
        }
        return s;
      })
    );
  };

  if (loading) return <p>Loading stores...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Available Stores</h2>
      <div
        style={{
          display: "grid",
          gap: "16px",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))"
        }}
      >
        {stores.length > 0 ? (
          stores.map(store => (
            <StoreCard
              key={store.id}
              store={store}
              user={user}
              onRatingUpdate={handleRatingUpdate}
            />
          ))
        ) : (
          <p>No stores found.</p>
        )}
      </div>
    </div>
  );
};

export default StoreList;
