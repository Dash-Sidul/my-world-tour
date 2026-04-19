import React, { use, useState } from 'react';
import Country from './Country';

// const handleVisited = (country) =>{
//    const newTotalVisited = [...totalVisited, ]
// }

const Countries = ({countryPromise}) => {
    const [totalVisited, setTotalVisited] = useState([])
const handleVisited = (country) =>{
    // console.log(country.name.official);
    const exits = totalVisited.find(c => c.name.official === country.name.official)
    if (exits) return;
    console.log(exits);
   const newTotalVisited = [...totalVisited, country]
    setTotalVisited(newTotalVisited)
    // console.log(totalVisited);
}

    const data = use(countryPromise);
    const countries = data.countries;
    return (
        <div>
            <div>
                <h1 style={{text:'center', color: 'Red'}}>Visited Country Name List</h1>
                {
                    totalVisited.map(country => <li className='card'>{country.name.official}</li>)
                }
               
            </div>
            <p>Country {countries.length}</p>
            <p>Total Visited Country :{totalVisited.length}</p>
            <div className="card-container">
                {
                countries.map(country => <Country
                     country = {country}
                     totalVisited = {totalVisited}
                     setTotalVisited = {setTotalVisited}
                     handleVisited = {handleVisited}
                     key={country.name.official}
                     ></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;