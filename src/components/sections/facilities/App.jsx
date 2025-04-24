

import React from 'react';
import FacilityCard from './FacilityCard';
import "remixicon/fonts/remixicon.css";


const App = () => {

const facilityCards = [
    { id: 1, title: "Free Shipping", subline: "On all orders above $50", icon: "ri-line", color: "#d1e7dd" },
    { id: 2, title: "24/7 Support", subline: "We're here to help anytime", icon: "ri-customer-service-2-line", color: "#cff4fc" },
    { id: 3, title: "Secure Payment", subline: "Your transactions are safe", icon: "ri-secure-payment-line", color: "#f8d7da" },
    { id: 4, title: "Easy Returns", subline: "Hassle-free returns policy", icon: "ri-refresh-line", color: "#fff3cd" },
];

  return (
    <div className='w-full px-4 my-3'>
         <div className='w-full max-w[1400px] flex flex-col gap-3'>
            { facilityCards.map(card => <FacilityCard key={card.id } card={card}/>)}
         </div>
    </div>
  );
};

export default App;