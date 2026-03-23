import React from "react";
import BookSection from "./BookSection";

const CategoryBooks = ({ title, books, type }) => {
  // ✅ Always ensure array (prevents crash)
  const safeBooks = books || [];

  if (safeBooks.length === 0) return null;

  const formattedItems = safeBooks.map((item) => {
    // ✅ Author & Corner
    if (type === "Author & Corner") {
      return {
        id: item?.id,
        title: item?.name,
        author: item?.bio,
        image: item?.image,
        extra: item?.books ? item.books.join(", ") : "",
      };
    }

    // ✅ Notes & Guide / E-Books
    if (type === "Notes & Guide" || type === "E-Books") {
      return {
        id: item?.id,
        title: item?.title,
        author: item?.author,
        image: item?.image,
        type: item?.type,
        availability: item?.availability,
        price: item?.price,
      };
    }

    // ✅ Default (normal books)
    return {
      id: item?.id,
      title: item?.title,
      author: item?.author,
      image: item?.image,
      price: item?.price,
    };
  });

  return <BookSection title={title} books={formattedItems} />;
};

export default CategoryBooks;