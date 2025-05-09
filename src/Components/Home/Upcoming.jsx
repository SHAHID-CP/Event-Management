import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';
import Singlecard from './Singlecard';
import Aos from "aos";

const Upcoming = () => {
    const data= useLoaderData();

    useEffect(()=>{
        Aos.init({duration:1500,delay:"200"});
    },[]);
    
    return (
        <div className='mt-32 py-5'>
            <div>
                <h2 className='text-5xl font-semibold mb-6 sm:mb-16'>Upcoming Events</h2>
            </div>
            <div className='flex flex-col w-full'>
                {
                    data.map(evenList =>(<Singlecard key={evenList.id} evenList={evenList}></Singlecard>))
                }
            </div>
            
        </div>
    );
};

export default Upcoming;