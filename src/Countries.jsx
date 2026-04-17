import React, { use } from 'react';
import Country from './Country';

const Countries = ({countryPromise}) => {
    const data = use(countryPromise);
    const countries = data.countries
    return (
        <div>
            <p>Country {countries.length}</p>
            <div className="card-container">
                {
                countries.map(country => <Country country = {country}></Country>)
            }
            </div>
        </div>
    );
};

export default Countries;