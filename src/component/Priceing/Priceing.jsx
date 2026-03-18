import { CopySlash } from 'lucide-react';
import React, { use } from 'react';
import PriceCard from '../PriceCard/PriceCard';
import DausiCard from '../DaysiCard/DausiCard';

const Priceing = ({priceingPromes}) => {
    const finalPrice=use(priceingPromes)
  
    return (
        <div className='max-sm:mt-40'>
            <h2 className='text-5xl font-bold'>Get Our MemberShip </h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {/* {
                    finalPrice.map(price => <PriceCard key={price.id} price={price}></PriceCard>)

                } */}

                {
                    finalPrice.map(card =><DausiCard key={card.id} card ={card}></DausiCard>)
                }
            </div>
            
        </div>
    );
};

export default Priceing; 