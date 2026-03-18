import React, { useState } from 'react';
import Link from './Link';
import { CircleX, Menu } from 'lucide-react';
const navigationData = [
  {
    id: "nav-home-101",
    name: "Home",
    path: "/",
  },
  {
    id: "nav-dash-202",
    name: "User",
    path: "/dashboard",
  },
  {
    id: "nav-inv-303",
    name: "Inventory ",
    path: "/inventory/all",
  },
  {
    id: "nav-rpt-404",
    name: "Financial ",
    path: "/reports/finance",
  },
  {
    id: "nav-set-505",
    name: "Account ",
    path: "/settings/account",
  },
];

const Navber = () => {
    const [open,setOpen]=useState(false)
    const links = navigationData.map((link) => (
      <Link key={link.id} link={link}></Link>
    ));




    return (
      <nav className="flex justify-between mx-10 text-white font-bold mt-5">
        <span className="flex items-center " onClick={() => setOpen(!open)}>
          {open ? (
            <CircleX className="md:hidden"></CircleX>
          ) : (
            <Menu className="md:hidden"></Menu>
          )}

          <ul
            className={`md:hidden absolute duration-1000  
            ${open ? "top-15" : "-top-70"}`}
          >
            {links}
          </ul>
          <h3 className="ml-4">My Navbar</h3>
        </span>

        <ul className="md:flex hidden">{links}</ul>

        {/* <ul className='flex'>
          {navigationData.map((route) => (
            <li className="mr-10">
              <a href={route.path}>{route.name}</a>
            </li>
          ))}
        </ul> */}
        {/* <ul className='flex '>
                <li className='mr-10'><a href="/">Home</a></li>
                <li className='mr-10'><a href="/about">About</a></li>
                <li className='mr-10'><a href="/blog">Blog</a></li>
            </ul> */}
        <button>Sing in</button>
      </nav>
    );
};

export default Navber;