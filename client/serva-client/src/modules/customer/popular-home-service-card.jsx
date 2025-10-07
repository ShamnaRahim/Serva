import React from "react"
import { useEffect , useState } from "react";



function PopularInHomeCard({segment}){

    const [cardData , setCardData] = useState([]);

    useEffect(() => {
        if(!segment) return;// stops here ✅.fetch never runs until segment is ready
 
        fetch(`http://localhost:5000/api/popular-cards?segment=${segment}`)
        .then(res => res.json())
        .then(data => setCardData(data))
        .catch(err => console.error("error fetching card data" ,err))
    },[segment]);
    return(        
        <div className="mb-3 pb-4">
            {cardData.map((data , index) => (
                <div class="card mt-3 mb-2" key={index}>
              <h5 class="card-header">Featured</h5>
              <div className="row g-0 align-items-center">

                 <div className="col-md-2 mt-1 ms-2 ">
                    <img src={data.image} style={{height:'8rem', width:"8rem"}} />
                 </div>
                <div className="col-md-8">
                    <div class="card-body">
                    <h5 class="card-title">{data.name}</h5>
                    <p class="card-text">{data.des}</p>
                    <a href="#" class="btn btn-primary">Book service</a>
                </div>
                </div>
              </div>
        </div>
            ))}
    </div>
        
        
    )
}
export default PopularInHomeCard;