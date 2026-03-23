
import React, { useState, useEffect } from "react";
import BookSection from "./BookSection";

const BookGrid = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("https://webbook-34f4c-default-rtdb.asia-southeast1.firebasedatabase.app/.json")
      .then(res => res.json())
      .then(result => {
        console.log("BookGrid API:", result); 
        setData(result);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <>
      {/* Tabs */}
      <div className="books-section">
        <div className="section-tabs">
          {Object.values(data?.sectionTabs || {}).map((tab, index) => (
            <div
              key={tab.id}
              className={`tab-item ${activeTab === index ? "active" : ""}`}
              onClick={() => setActiveTab(index)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-label">{tab.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Book Sections */}
      <BookSection books={Object.values(data?.productsData || {})} />
      
      <BookSection
        title="Children Book Set"
        books={Object.values(data?.childrenBooks || {})}
      />

      <BookSection
        title="Travel Book Set"
        books={Object.values(data?.travelBooks || {})}
      />
    </>
  );
};

export default BookGrid;