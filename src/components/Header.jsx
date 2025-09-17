import React from "react";

const Header = () => {
  return (
    <div className="flex justify-between items-center p-4 ml-[10px]">
      <nav>
        <ul className="flex gap-6 font-semibold">
          <li>Home</li>
          <li>About us</li>
          <li>Services</li>
          <li>Contact us</li>
        </ul>
      </nav>

      <div>
        <h1 className="font-bold text-[25px] font-serif mr-10">Dream Agency</h1>
      </div>
      <div className="flex gap-4">
        <div className="relative w-[30px] h-[30px] mt-1">
          <img src="Ellipse 8.png" width={30} height={30} className="w-full h-full"/>
          <img src="12967496761553233092 (1) 2.png" width={10} height={10} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
        </div>

        <div className="relative w-[30px] h-[30px] mt-1">
          <img src="Ellipse 8.png" width={30} height={30} className="w-full h-full"/>
          <img src="14459920111530103316 2.png" width={15} height={15} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
        </div>
        
        <div className="relative w-[30px] h-[30px] mt-1">
          <img src="Ellipse 8.png" width={30} height={30} className="w-full h-full"/>
          <img src="16304616191553750378 2.png" width={15} height={15} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
        </div>

      </div>
    </div>
  );
};

export default Header;
