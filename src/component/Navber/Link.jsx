import React from 'react';

const Link = ({ link }) => {
  return (
    <li className='mr-5 px-2 hover:bg-amber-100 hover:text-black'>
        <a href={link.path}>{link.name}</a>
    </li>
  )
};

export default Link;