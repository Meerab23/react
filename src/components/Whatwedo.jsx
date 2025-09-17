import React from "react";

const Whatwedo = () => {
  return (
    <section className="pr-10 mt-[200px]">
      <div className="w-full h-[400px] bg-[url('/Rectangle.png')] bg-cover bg-center">
        <div className="flex justify-center items-center">
          <h1 className="text-[30px] leading-tight text-[#331B3B] mt-12 w-[216px] mb-0">
            <b>What we do</b> for your Business
          </h1>
        </div>
        <div className="h-[10px] w-[100px] bg-yellow-500 ml-[650px] mt-0"></div>

        <div className="flex justify-between align-middle gap-10 mt-10">
           <div>
            <img src="Group 1.png" width={50} height={50} className="ml-12 mr-5 mt-40"/>
           </div>
           <div className="w-[500px] bg-white p-4 rounded-lg relative">
            <img src="smallrec1.png" width={40} height={40} className="mb-3"/>
            <img src="websitee.png" width={26} height={26} className="absolute top-5 left-5"/>
            <h2 className="text-[18px] font-bold mb-2">Website Design</h2>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
           </div>
           <div className="w-[450px] bg-white p-4 rounded-lg relative">
            <img src="smallrec2.png" width={40} height={40} className="mb-3"/>
            <img src="computer.png" width={26} height={26} className="absolute top-5 left-5"/>
            <h2 className="text-[18px] font-bold mb-2">Web Development</h2>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
           </div>
           <div className="w-[450px] bg-white p-4 rounded-lg relative">
            <img src="smallrec3.png" width={40} height={40} className="mb-3"/>
            <img src="mobile-phone.png" width={26} height={26} className="absolute top-5 left-5"/>
            <h2 className="text-[17px] font-bold mb-2">MobileApp Development</h2>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
           </div>
           <div className="w-[450px] bg-white p-4 rounded-lg relative">
            <img src="smallrec4.png" width={40} height={40} className="mb-3"/>
            <img src="rocket.png" width={26} height={26} className="absolute top-5 left-5"/>
            <h2 className="text-[18px] font-bold mb-2">Marketing</h2>
            <p>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Whatwedo;
