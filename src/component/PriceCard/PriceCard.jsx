import React from "react";
import FeaturesPrice from "./FeaturesPrice";

const PriceCard = ({ price }) => {
  //  const {name,price,id,features}=price
  return (
    <div className=" flex flex-col border bg-amber-700 rounded-2xl text-black font-bold p-5">
      {/* card heder  */}
      <div>
        <h4 className="text-3xl">{price.name}</h4>
        <h4 className="text-2xl">${price.price}/month</h4>
      </div>
      {/* card body  */}
      <div className="bg-amber-400 rounded-2xl p-2 mt-10 flex-1">
        <p>{price.id}</p>
        {price.features.map((feature, index) => (
          <FeaturesPrice key={index} feature={feature}></FeaturesPrice>
        ))}
      </div>
      <button className="btn w-full mt-4">Subsrcibe Now</button>
    </div>
  );
};

export default PriceCard;
