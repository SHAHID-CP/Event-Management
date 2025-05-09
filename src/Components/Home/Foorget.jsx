import React from 'react';

const Foorget = () => {
    return (
        <div className='mt-32 py-5'>
            <h2 className='text-5xl font-bold text-center'>Forget Password</h2>


            <div className="card bg-gray-300 w-full mx-auto mt-20 max-w-sm shrink-0 shadow-2xl border-2 border-orange-600">
            <h3 className="text-3xl text-center font-bold">Forget now</h3>
            <div className="card-body">
                <form   className="fieldset">
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email"/>
                    <button className="btn btn-neutral mt-4">Reset password</button>
                </form>
            </div>
        </div>

        </div>

    );
};

export default Foorget;