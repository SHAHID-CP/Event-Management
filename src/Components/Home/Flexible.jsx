import React from 'react';
import { CiDiscount1 } from "react-icons/ci";
import { MdPayment } from "react-icons/md";
import { BsTicketPerforated } from "react-icons/bs";
import { LuHandshake } from "react-icons/lu";

const Flexible = () => {
    return (
        <div className='mb-32'>
            <h2 className='text-5xl font-bold mb-16'>Simple, Flexible and Transparent Pricing</h2>
            <div className='grid lg:grid-cols-2 xl:grid-cols-4 gap-5'>

                <div className='border-2 border-gray-400 p-8 rounded-2xl text-center'>
                    <div className='flex justify-center'>
                    <CiDiscount1 size={60} color='blue' />
                    </div>
                    <h3 className='text-2xl font-semibold mt-4'>Get Started for Free</h3>
                    <p>No credit card required</p>
                </div>


                <div className='border-2 border-gray-400 p-8 rounded-2xl text-center'>
                    <div className='flex justify-center'>
                    <MdPayment size={60} color='blue' />
                    </div>
                    <h3 className='text-2xl font-semibold mt-4'>Get Started for Free</h3>
                    <p>No credit card required</p>
                </div>


                <div className='border-2 border-gray-400 p-8 rounded-2xl text-center'>
                    <div className='flex justify-center'>
                    <BsTicketPerforated size={60} color='blue' />
                    </div>
                    <h3 className='text-2xl font-semibold mt-4'>Get Started for Free</h3>
                    <p>No credit card required</p>
                </div>

                <div className='border-2 border-gray-400 p-8 rounded-2xl text-center'>
                <div className='flex justify-center'>
                <LuHandshake size={60} color='blue' />
                </div>
                    <h3 className='text-2xl font-semibold mt-4'>Get Started for Free</h3>
                    <p>No credit card required</p>
                </div>
            </div>

        </div>
    );
};

export default Flexible;
