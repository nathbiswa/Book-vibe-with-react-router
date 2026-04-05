import React, { use } from "react";
import BookCard from "../Ui/BookCard/BookCard";

const dataFetch = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(dataFetch);
  console.log(books);
  return (
    <div className="my-12 container mx-auto">
      <h2 className="text-3xl font-bold text-center py-8">Books</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {books.map((book, ind) => {
          return (
            <BookCard key={ind} book={book}/>
          );
        })}
      </div>
    </div>
  );
};

export default AllBooks;
