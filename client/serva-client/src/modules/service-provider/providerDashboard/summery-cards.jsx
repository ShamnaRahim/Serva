import React from "react";
import '../../../stylesheet/provider/Dashboard/summery-cards.css'
function SummeryCards(){
    return(
        <section>
            <div className="row">
                <div className="col-md-3 summery-cards mt-3">
                    <h4>Total Bookings</h4>
                    <h5>0</h5>
                </div>
                 <div className="col-md-3 summery-cards mt-3">
                    <h4>Pending Requests</h4>
                    <h5>0</h5>
                </div>
                 <div className="col-md-3 summery-cards mt-3">
                    <h4>Earnings</h4>
                    <h5>0</h5>
                </div>
                 <div className="col-md-3 summery-cards mt-3">
                    <h4>Rating</h4>
                    <h5>0</h5>
                </div>
                
            </div>
        </section>
    )
}
export default SummeryCards;