import React,{useEffect,useState} from "react";
import CustomerNavbar from "./navbar";
import PopularServices from './popular-home-service-card'
import Footer from './footer-home'
import Category from './category-card'
import { Link } from "react-router-dom";


function DashboardCustomer() {
  
  const [userName, setUserName] = useState('');
  
  useEffect(()=>{
    const storedName = localStorage.getItem("name")
    if(storedName){
      setUserName(storedName)
    }
  },[])
  return (
    <div>
      <CustomerNavbar />
      <h1 className="text-center mt-4">What are you looking for today{userName ? `, ${userName}!` : '!'}</h1>
      <section className=" container-fluid section-color pb-4 mb-4">
        <h3 className="text-center mb-2 me-5  text-danger">Popular Categories</h3>
        <Category />
      </section>

   <section className="section-othercolor">
    <div>
      <div className="row">
        <div className="col text-start mt-3 ">
        <h3 className="text-danger ms-2 ">Popular in Home Services</h3>
      </div>
      <div className="col text-end me-5 mt-3 ">
        <Link to ='' className="btn btn-success">See all</Link>
      </div>
      </div>
      
      <PopularServices segment='home'/>
    </div>
   </section>

   <section className="section-color">
    <div>
      <div className="row">
        <div className="col text-start mt-3 ">
        <h3 className="text-danger ms-2">Popular in Daily Help/Domestic Helpers</h3>
      </div>
      <div className="col text-end me-5 mt-3 ">
        <Link to ='' className="btn btn-success">See all</Link>
      </div>
      </div>
      <PopularServices segment='dailyhelp' />
    </div>
   </section>

   <section className="section-othercolor">
    <div>
      <div className="row">
        <div className="col text-start mt-3 ">
        <h3 className=" text-danger ms-2"> Popular in Repair&Maintenance</h3>
      </div>
      <div className="col text-end me-5 mt-3 ">
        <Link to ='' className="btn btn-success">See all</Link>
      </div>
      </div>
      <PopularServices segment='maintanance' />
    </div>
   </section>

   <section className="section-color">
    <div>
      <div className="row">
        <div className="col text-start mt-3 ">
        <h3 className="text-danger ms-2">Popular in Daily Help/Domestic Helpers</h3>
      </div>
      <div className="col text-end me-5 mt-3 ">
        <Link to ='' className="btn btn-success">See all</Link>
      </div>
      </div>
      <PopularServices segment='beauty' />
    </div>
   </section>

   <section className="section-footercolor">
    <Footer />
   </section>
</div>
  );
}

export default DashboardCustomer;
