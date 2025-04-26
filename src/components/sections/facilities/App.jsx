

import React from 'react';
import FacilityCard from './FacilityCard';
import "remixicon/fonts/remixicon.css";

const App = () => {
  
const facilityCards = [
  { id: 1, title: "Free Shipping", subline: "On all orders above $50", icon: "ri-truck-line", color: "bg-green-100" },
  { id: 2, title: "24/7 Support", subline: "We're here to help anytime", icon: "ri-customer-service-2-line", color: "bg-cyan-100" },
  { id: 3, title: "Secure Payment", subline: "Your transactions are safe", icon: "ri-secure-payment-line", color: "bg-red-100" },
  { id: 4, title: "Easy Returns", subline: "Hassle-free returns policy", icon: "ri-refresh-line", color: "bg-yellow-100" },
];

  return (
    <div className='w-full px-4 my-3'>
         <div className='w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3'>
            { facilityCards.map(card => <FacilityCard key={card.id } card={card}/>)}
         </div>
    </div>
  );
};

export default App;