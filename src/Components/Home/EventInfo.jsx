import React from 'react';
import ReservedSeat from './ReservedSeat';

const EventInfo = ({singEvent}) => {
    const{name,thumbnail,category,date,location,entry_fee,description} =singEvent || {};
    return (
        <div className='bg-gray-300 rounded-2xl'>
            <div>
                <h2 className=' p-2 text-5xl font-bold mt-32 mb-6'>Event Details</h2>
                <p className='text-2xl font-semibold w-3/5 mx-auto text-center'>{description}</p>
                <div className=" p-2 grow flex flex-col justify-end">
                <div className='flex justify-between sm:mb-4'>
                    <p className='bg-orange-500 p-1 rounded-xl'>Date: {date}</p>
                    <p className='bg-blue-300 p-1 rounded-xl ml-2'>Entry fee: {entry_fee}</p>
                </div>

                <div>
                <h2 className='text-2xl font-semibold'>{name}</h2>
                <p className='font-medium'>Category: <span></span>{category}</p>
                <p className='font-medium'>Location: <span>{location}</span></p>
                </div>
                
                </div>
            </div>
            <div className='mt-8'>
                <ReservedSeat thumbnail={thumbnail}></ReservedSeat>
            </div>
        </div>
    );
};

export default EventInfo;