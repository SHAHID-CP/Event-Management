import React from 'react';

const Hero = () => {
    return (
        <div className='bg-[#4b4b4b] min-h-[calc(100vh-230px)] p-2 sm:p-8  rounded-b-4xl sm:flex sm:justify-between items-center'>
            <div className='size-2/4'>
                <h1 className='text-4xl lg:text-7xl font bold text-orange-600'>Build events that build community</h1>
                <p className='mt-4 sm:text-2xl font bold text-white'>Gone are the days of cluttered event management software. Go from event concept to full launch event in seconds.</p>
                <button  className="btn mt-12 not-sm:mb-12 bg-gray-300 rounded-full border-none text-[#ff5835] sm:text-xl font-bold">Lern More</button>
            </div>
            <div className='sm:size-2/4 flex sm:justify-self-end'>
                <img className='' src="https://i.ibb.co.com/DDcfpHXh/cropped-nav-Logo-1.png" alt="" />
            </div>
        </div>
    );
};

export default Hero;