import React from 'react'

const Hero = () => {
  return (
    <div className='flex justify-between ml-[10px]'>
        <div className='w-[400px] h-[100px] ml-10 mt-10'>
            <h1 className='text-[60px] leading-tight text-[#331B3B] '><b>We Help you</b> to grow your Business</h1>
            <div className="h-[10px] w-[230px] bg-yellow-500 -mt-5"></div>
            <p className='mt-10 w-[480px]'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
            <button className='bg-[#331B3B] text-white px-6 py-2 rounded-md mt-10 hover:bg-blue-800'>GET STARTED</button>
        </div>
        <div className='relative w-[600px] h-[400px] '>
           <img src="Vector 1.png" width={400} height={500} className='absolute right-0 top-0'/>
           <img src="Ellipse 11.png" width={400} height={500} className='absolute top-11 left-2'/>
            <img src="Vector 3.png" width={300} height={400} className='absolute top-5 left-14' />
            <img src="Mask Group.png" width={500} height={400} className='absolute top-12 left-5' />
        </div>

    </div>
  )
}

export default Hero