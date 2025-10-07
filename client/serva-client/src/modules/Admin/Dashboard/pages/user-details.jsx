import React from "react";
import { StatsCards } from "../../../../components/ui/statsCard";
import { FaUser } from "react-icons/fa";
import ViewUserDetails from "../components/viewUserDetails";

export default function UserDetails(){

 const cardDetails = [
    {title:'Total Customers', icon:<FaUser />, count:'10'},
    {title:'Total Providers', icon:<FaUser />, count:'20'},
    
 ]
    return(
        <section>
            <div className="flex flex-col w-full px-4 py-2">
                <h2>User Details</h2>
                <div className="grid grid-cols-3 gap-6 justify-items-center">
                    {cardDetails.map((item, index)=>(
                        <StatsCards
                        key={index}
                        title={item.title}
                        icon={item.icon}
                        value={item.count}
                        >
                        </StatsCards>
                    )    
                    )}
                </div>

                <div className=""><ViewUserDetails /></div>
            </div>
        </section>
    )
} 