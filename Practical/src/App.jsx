import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [startIndex, setStartIndex] = useState(0);

  const itemsPerPage = 4;

  // Fetch API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  // Slice current 4 images
  const currentItems = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Next handler
  const handleNext = () => {
    if (startIndex + itemsPerPage < products.length) {
      setStartIndex(startIndex + itemsPerPage);
    }
  };

  // Previous handler
  const handlePrevious = () => {
    if (startIndex - itemsPerPage >= 0) {
      setStartIndex(startIndex - itemsPerPage);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Product Image Slider</h2>

      {/* Images */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        {currentItems.map((item) => (
          <img
            key={item.id}
            src={item.thumbnail}
            alt={item.title}
            width="150"
          />
        ))}
      </div>

      <br />

      {/* Buttons */}
      <button
        onClick={handlePrevious}
        disabled={startIndex === 0}
      >
        Previous
      </button>

      <button
        onClick={handleNext}
        disabled={startIndex + itemsPerPage >= products.length}
      >
        Next
      </button>
    </div>
  );
}

export default App;