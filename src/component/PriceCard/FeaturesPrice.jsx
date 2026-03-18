
import { Check } from 'lucide-react';
import React from 'react';

const FeaturesPrice = ({feature}) => {
    return (
      <p className='flex mt-4 bg-white p-2 rounded-2xl'>
        <Check className='mr-2'></Check>{feature}
      </p>
    );
};

export default FeaturesPrice;