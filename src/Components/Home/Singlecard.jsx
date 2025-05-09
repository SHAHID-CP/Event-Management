import React from 'react';

import "aos/dist/aos.css";
import { Link } from 'react-router';

const Singlecard = ({evenList}) => {
    const{id,name,thumbnail,category,date,location,entry_fee} =evenList || {};
    return (
        
        <div className=" bg-base-100 not-sm:max-w-96 not-sm:mx-auto shadow-sm mb-6 sm:mb-16 sm:flex "  data-aos="zoom-in" >
            <div className=''>
                    <img className='' src={thumbnail} alt="Shoes" />
            </div>
            <div className="bg-gray-300 p-2 grow flex flex-col justify-end">
                <div className='flex justify-between sm:mb-4'>
                    <p className='bg-orange-500 p-1 rounded-xl'>Date: {date}</p>
                    <p className='bg-blue-300 p-1 rounded-xl ml-2'>Entry fee: {entry_fee}</p>
                </div>

                <div>
                <h2 className='text-2xl font-semibold'>{name}</h2>
                <p className='font-medium'>Category: <span></span>{category}</p>
                <p className='font-medium'>Location: <span>{location}</span></p>

                <Link to={`/eventdetails/${id}`}>
                    <button className='btn bg-black text-[#ff5835] w-full mt-2 sm:mt-4'>View More</button>
                </Link>
                </div>
                
            </div>
        </div>

    );
};

export default Singlecard;

// card  card-body