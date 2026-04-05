import React from "react";
import bannerImg from "../../assets/hero_img.jpg"

const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-[60vh] rounded-2xl container mx-auto">
        <div className="hero-content flex-col md:flex-row-reverse md:w-full justify-between p-20">
          <img
            src={bannerImg}
            className="w-[400px] md:w-[350px] rounded-lg shadow-2xl"
          />
          <div className="space-y-10">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">Books to freshen up <br /> your bookshelf</h1>
            <button className="btn btn-success text-white">View The List</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
