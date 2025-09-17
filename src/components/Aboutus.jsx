import React from 'react'

const Aboutus = () => {
  return (
    <div className='flex justify-start mt-[100px] gap-10'>
        <div className='relative w-[900px] h-[400px] ml-10 '>
            <img src='Ellipse 16.png' width={400} height={400} className='absolute top-0 left-0 z-0'/>
            <img src='Vector2.png' width={500} height={700} className='absolute top-0 left-0 z-10'/>
            <img src='Group2.png' width={630} height={700} className='absolute -top-44 -left-10 z-20'/>
        </div>
        
        <div className='w-[400px] h-[100px] mr-40 mt-20'>
            <h1 className='text-[30px] leading-tight text-[#331B3B] '><b>About Us</b> <br></br> Fake or Real</h1>
            <div className="h-[10px] w-[60px] bg-yellow-500 mt-0 ml-[103px]"></div>
            <p className='mt-5 w-[480px] pr-5'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <p className='mt-5 w-[480px] pr-5'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

            <button className='bg-[#331B3B] text-white px-6 py-2 rounded-md mt-10 hover:bg-blue-800'>GET STARTED</button>
        </div>
    </div>
  )
}

export default Aboutus