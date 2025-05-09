import React from 'react';
import Carossell from './Carossell';

const Choiese = () => {
    return (
        <div className='mt-32 sm:flex gap-5 py-5 '>
            <div className='sm:w-2/4'>
                <h2 className='text-5xl font-semibold'>Why Choose Us?</h2>
                <p className='text-2xl mt-6 font-medium text-gray-600'>Streamline your event planning with a simple, unified interface. Set up your event in just a few simple steps and stop saving time and effort organizing.</p>
            </div>
            <div className='sm:w-2/4 mt-4 sm:mt-0'>
               <Carossell></Carossell>
            </div>

        </div>
    );
};

export default Choiese;