import React from 'react';

const Priceing = () => {
    return (

    <div className='mt-32 py-5'>
        <h2 className='text-5xl font-bold mb-8'>Choise Your Plan</h2>

        <div className='grid sm:grid-cols-2 lg:grid-cols-4  gap-4'>
            <div className=' border-2 border-black rounded-2xl'>
                <div className='bg-gray-300 p-4 rounded-2xl'>
                <p className='text-2xl font-bold'>Basic</p>
                <p className='text-4xl font-bold'>Taka: 500</p>
                <p>per registration</p>
                <p className='text-xl font-medium mt-4'>Perfect for small events and first-time organizers</p>
                <button className='btn btn-primary w-full mt-4'>Get Started</button>
                </div>

                <div className='text-sm font-semibold p-4 rounded-2xl'>
                    <p>Unlimited events</p>
                    <p>Unlimited free registration types</p>
                    <p>Registration form to collect registrant details</p>
                </div>
            </div>
            <div className=' border-2 border-black rounded-2xl'>
                <div className='bg-gray-300 p-4 rounded-2xl'>
                <p className='text-2xl font-bold'>Pro</p>
                <p className='text-4xl font-bold'>Taka: 700</p>
                <p>per registration</p>
                <p className='text-xl font-medium mt-4'>Perfect for small events and first-time organizers</p>
                <button className='btn btn-primary w-full mt-4'>Get Started</button>
                </div>

                <div className='text-sm font-semibold p-4 rounded-2xl'>
                    <p>Unlimited events</p>
                    <p>Unlimited free registration types</p>
                    <p>Registration form to collect registrant details</p>
                </div>
            </div>
            <div className=' border-2 border-black rounded-2xl'>
                <div className='bg-gray-300 p-4 rounded-2xl'>
                <p className='text-2xl font-bold'>Plus</p>
                <p className='text-4xl font-bold'>Taka: 1100</p>
                <p>per registration</p>
                <p className='text-xl font-medium mt-4'>Perfect for small events and first-time organizers</p>
                <button className='btn btn-primary w-full mt-4'>Get Started</button>
                </div>

                <div className='text-sm font-semibold p-4 rounded-2xl'>
                    <p>Unlimited events</p>
                    <p>Unlimited free registration types</p>
                    <p>Registration form to collect registrant details</p>
                </div>
            </div>
            <div className=' border-2 border-black rounded-2xl'>
                <div className='bg-gray-300 p-4 rounded-2xl'>
                <p className='text-2xl font-bold'>Custom</p>
                <p className='text-4xl font-bold'>Taka: 1500</p>
                <p>per registration</p>
                <p className='text-xl font-medium mt-4'>Perfect for small events and first-time organizers</p>
                <button className='btn btn-primary w-full mt-4'>Get Started</button>
                </div>

                <div className='text-sm font-semibold p-4 rounded-2xl'>
                    <p>Unlimited events</p>
                    <p>Unlimited free registration types</p>
                    <p>Registration form to collect registrant details</p>
                </div>
            </div>
        </div>


    </div>

        
    );
};

export default Priceing;