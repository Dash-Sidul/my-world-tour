import React from 'react';

const Country = ({country}) => {
    console.log(country.flags.flags);
    return (
        <div className='card'>
            <h3>Country name :<span className='country-name'>{country.name.official} </span></h3>
            <div className='image-container'>
                <img src={country.flags.flags.png} alt=""className='image' />
            </div>
        </div>
    );
};

export default Country;