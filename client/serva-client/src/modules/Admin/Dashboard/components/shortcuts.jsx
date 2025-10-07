import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import '../../../../stylesheet/Admin/shortcuts.css'
import { FaArrowRight } from "react-icons/fa";
import { Label } from "recharts";

export default function Shortcuts(){
    const links = [
        {path:'', Label:'Manage Customer' , icon:<FaArrowRight />},
        {path:'', Label:'Manage Providers' , icon:<FaArrowRight />},
        {path:'', Label:'Manage Service' , icon:<FaArrowRight />},
        {path:'', Label:'View Bookings' , icon:<FaArrowRight />}
    ]
    return(
        <div className="w-100 h-auto border rounded-md pt-2 pl-2 pb-5">
            <h6 className="text-lg font-semibold mb-3">Shortcuts</h6>
            <div className="grid grid-cols-2 gap-[5rem] px-2
            md:grid-cols-4 sm:grid-cols-2
            ">
                {links.map((item)=>(
                    <Link
                    className="flex shortcutButton gap-2 px-1"
                    to={item.path}
                    
                    >{item.Label}
                      <span className="mt-1 opacity-60 sm:mt-2">{item.icon}</span>  
                    </Link>
                ))}
            </div>
        </div>
    )
} 
{/*"flex gap-[5rem] px-8"*/}