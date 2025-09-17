import React from "react";

const OurWork = () => {
  return (
    <div className="mt-[150px]">
      <div className="w-11/12 h-[400px] bg-[url('/Rectangle3.png')] bg-cover bg-center ml-20 ">
        <div className="flex justify-between">
          <h1 className="text-[30px] leading-tight text-[#331B3B] ">
            <b>Our Recent Work</b> <br></br> By Our Experts
          </h1>
          <div>
          <p className="mt-5 w-[480px] pr-10">
            Lorem Ipsum has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>
        </div>
        </div>
        <div className="h-[10px] w-[80px] bg-yellow-500 ml-[103px] -mt-6"></div>
        

        <div className="flex justify-evenly mt-20">
        <div className="w-52 h-48 bg-[url('/Rectanglewhite.png')] bg-cover bg-center relative ">
           <img src="box1.png" className="absolute top-2 left-0 h-36 w-40 rounded-md p-1"/>
           <img src="box2.png" className="absolute top-2 left-40 h-36 w-10 rounded-md p-1"/>
           <div className="flex justify-between px-2">
            <p className="mt-[150px]"><b>UI Soup</b></p>
            <p className="text-[10px] mt-[155px] border border-black p-[2px] rounded-lg">View Work</p>
           </div>

        </div>

        <div className="w-52 h-48 bg-[url('/Rectanglewhite.png')] bg-cover bg-center relative">
        <img src="box3.png" className="absolute top-2 left-0 h-36 w-40 rounded-md p-1"/>
           <img src="box4.png" className="absolute top-2 left-40 h-36 w-10 rounded-md p-1"/>
           <div className="flex justify-between px-2">
            <p className="mt-[150px]"><b>Goldcrown Labs</b></p>
            <p className="text-[10px] mt-[155px] border border-black p-[2px] rounded-lg">View Work</p>
           </div>
        </div>

        <div className="w-52 h-48 bg-[url('/Rectanglewhite.png')] bg-cover bg-center relative">
        <img src="box5.png" className="absolute top-2 left-0 h-36 w-40 rounded-md p-1"/>
           <img src="box4.png" className="absolute top-2 left-40 h-36 w-10 rounded-md p-1"/>
           <div className="flex justify-between px-2">
            <p className="mt-[150px]"><b>Close Concierge</b></p>
            <p className="text-[10px] mt-[155px] border border-black p-[2px] rounded-lg">View Work</p>
           </div>
        </div>
      </div>

      </div>

      


    </div>
  );
};

export default OurWork;
