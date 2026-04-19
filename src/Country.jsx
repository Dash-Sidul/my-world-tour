import React, { useState } from 'react';

const Country = ({country ,totalVisited, setTotalVisited, handleVisited}) => {
    // console.log(country.flags.flags);
    // console.log(country);
    const [add, setAdd] = useState(false)
    const handleClick = () =>{
        setAdd(!add)
        handleVisited(country)
        // if(!add){
        //     setTotalVisited(totalVisited + 1)
        // }
        // else{
        //     setTotalVisited(totalVisited - 1)
        // }
        // setAdd(!add)
    }

    return (
        <div className='card'>
            <div>
                <h3>Country name :<span className='country-name'>{country.name.official} </span></h3>
            <button className={`btn ${add ? "added": ""}`} onClick={handleClick}>{add ? 'Added To Favorite': 'Add to Favorite'}</button>
            </div>
            <div className='image-container'>
                <img src={country.flags.flags.png} alt=""className='image' />
            </div>
        </div>
    );
};

export default Country;