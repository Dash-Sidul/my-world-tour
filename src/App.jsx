import { Suspense } from 'react';
import Countries from './Countries'


function App() {
 const fetchCountry = async() =>{
  const res = await fetch('https://openapi.programming-hero.com/api/all');
  return res.json();
 }
 const countryPromise = fetchCountry()
  return (
    <div className='border'>
      {
        <Suspense fallback={<h3>All Countries Loading...</h3>}>
          <Countries countryPromise={countryPromise}></Countries>
        </Suspense>
      }
     

     
    
      

      
    </div>
  )
}

export default App
