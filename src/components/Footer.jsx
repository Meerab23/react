import React from 'react'

const Footer = () => {
  return (
    <div className="w-full h-[400px] bg-[url('Rectangle39.png')] bg-cover bg-center mt-32 flex justify-evenly items-center">
          <div className='w-72 mt-10 ml-10'>
            <h1 className='text-[30px] text-white font-serif py-3'>Dream Agency</h1>
            <p className='text-white'>Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries.</p>
            <p className='text-white mt-5 mb-5 font-semibold'>Get In Touch</p>
            <input type="text" placeholder="Enter Your Email" className='p-2 text-white bg-black border border-white'/>
            <button className='bg-white text-black px-6 py-2'>SEND</button>
          </div>
        <div>
            <img src='Rectangle42.jpg' height={450} width={450} />
        </div>
    </div>
  )
}

export default Footer