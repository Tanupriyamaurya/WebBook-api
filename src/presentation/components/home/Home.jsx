
import { useState, useEffect } from "react";
import { styled, Box } from "@mui/material";
import CategoryRow from "./CategoryRow";
import CarouselComponent from "./CarouselComponent";
import CategoryBooks from "./CategoryBooks";
import AuthorCorner from "./AuthorCorner";
import HomeFooter from "./HomeFooter";

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [data, setData] = useState(null);
  useEffect(() => {
    fetch("https://webbook-34f4c-default-rtdb.asia-southeast1.firebasedatabase.app/.json")
      .then(res => res.json())
      .then(result => {
        console.log("API:", result);
        setData(result);
      })
      .catch(err => console.log(err));
  }, []);

  
  const toArray = (obj) => Object.values(obj || {});


  const categoryMap = {
    "School Books": toArray(data?.schoolBooks),
    "College Books": toArray(data?.collegeBooks),
    "Competitive Exams": toArray(data?.competitiveBooks),
    "E-Books": toArray(data?.eBooks),
    "Notes & Guides": toArray(data?.notesAndGuides),
  };

  return (
    <>
    
      <CategoryRow 
        onCategoryClick={setSelectedCategory}
        categories={data?.secondaryNavData}
        menuCategories={data?.categories}
      />
      {!selectedCategory && (
        <Component>
          <CarouselComponent />
        </Component>
      )}

      {selectedCategory && (
        <CategoryBooks
          title={selectedCategory}
          books={categoryMap[selectedCategory] || []}
          type={selectedCategory}
        />
      )}

      {selectedCategory === "Author Corner" && (
        <AuthorCorner authors={toArray(data?.authorCorner)} />
      )}

      <HomeFooter />
    </>
  );
};

export default Home;

const Component = styled(Box)`
  padding: 10px;
  background: #f2f2f2;
`;