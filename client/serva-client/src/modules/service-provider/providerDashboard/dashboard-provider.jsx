import React from "react"
import HeaderProvider from "./components/header";
import TopLinks from './topLinks';
import SummeryCards from './summery-cards'
import QuickActions from "./quick-actions";
import FooterProvider from "./footer";

function DashboardProvider(){
    return(
        <section>
            <div className="row">
                <HeaderProvider />
            </div>
            <div>
                <TopLinks />
            </div>
            <div className="mt-4">
                <h2 className="text-center welcome-message">HEY Service Provider</h2>
            </div>
            <div>
                <SummeryCards />
            </div>
            <div>
                <QuickActions />
            </div>
            <div>
                <FooterProvider />
            </div>
            
        </section>
           
    )
}
export default DashboardProvider;