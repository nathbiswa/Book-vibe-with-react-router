import React from 'react';
import { MdOutlineStarOutline } from "react-icons/md";

const BookCard = ({book}) => {
    return (
        <div className="card bg-base-100 shadow-sm">
              <figure className="p-10">
                <img
                  src={book.image}
                  alt={book.bookName}
                  className="rounded-xl h-[220px]"
                />
              </figure>
              <div className="card-body">
                <div className="flex items-center gap-3">
                  {book.tags.map((tag, ind) => (
                    <div key={ind} className="badge badge-success">{tag}</div>
                  ))}
                </div>
                <div className="space-y-5">
                  <h2 className="card-title text-3xl font-bold">
                    {" "}
                    {book.author}{" "}
                  </h2>
                  <p className="text-xl font-semibold">By: {book.bookName}</p>
                </div>

                <div className="card-actions justify-between">
                  <div className="text-xl font-semibold">{book.category}</div>
                  <div className="flex justify-center items-center gap-3">
                    <div className="text-xl font-semibold">{book.rating}</div>
                    <span >
                      <MdOutlineStarOutline className="text-2xl"/>
                    </span>
                  </div>
                </div>
              </div>
            </div>
    );
};

export default BookCard;