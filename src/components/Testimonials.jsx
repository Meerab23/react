import React from "react";

const Testimonials = () => {
  return (
    <div className="mt-36">
      <div>
        <h1 className="text-[30px] leading-tight text-[#331B3B]  text-center">
          <b>Our Testimonials</b> <br></br> What Our Clients Are Saying
        </h1>
        <div className="h-[8px] w-[80px] bg-yellow-500 ml-[805px] -mt-1"></div>
      </div>

      <div className="flex justify-center gap-5 mt-10">
        <div className="w-[400px] h-[250px] bg-[#F5F5F5] rounded-lg p-3 text-left">
          <img src="commas.png" width={40} height={40} className="mt-5 mb-5" />
          <p className="mb-2">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book. It has survived not only
            five centuries.
          </p>
          <p className="font-semibold ml-5">UI Soup</p>
        </div>

        <div className="w-[400px] h-[250px] bg-[#F5F5F5] rounded-lg p-3 text-left">
          <img src="commas.png" width={40} height={40} className="mt-5 mb-5" />
          <p className="mb-2">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book. It has survived not only
            five centuries.
          </p>
          <p className="font-semibold ml-5">UI Soup</p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
