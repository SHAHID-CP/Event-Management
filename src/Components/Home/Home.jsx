import React from 'react';
import Hero from './Hero';
import Choiese from './Choiese';
import Upcoming from './Upcoming';
import Flexible from './Flexible';

const Home = () => {
    return (
        <div>
            <Hero></Hero>
            <Choiese></Choiese>
            <Upcoming></Upcoming>
            <Flexible></Flexible>
        </div>
    );
};

export default Home;