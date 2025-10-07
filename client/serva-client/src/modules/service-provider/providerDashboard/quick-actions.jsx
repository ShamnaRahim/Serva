import React from "react";
import '../../../stylesheet/provider/Dashboard/quick-action.css'
import '../../../stylesheet/provider/Dashboard/top-links.css'
import { Link } from "react-router-dom";

function QuickActions(){
    return(
        <section>
            <div className="row">
                <div className="">
                    <section className="section-quickaction mt-4">
                        <h2>Quick Actions</h2>
                        <div className="outlined-container">
                            <div className="col">
                                <Link className="outlined-container-link">View all requests</Link>
                            </div>
                            <div className="col">
                                <Link className="outlined-container-link">Add new service</Link>
                            </div>
                            <div className="col">
                                <Link className="outlined-container-link">Manage availablity</Link>
                            </div>
                            <div className="col">
                                <Link className="outlined-container-link">View complaints</Link>
                            </div>
                            <div className="col">
                                <Link className="outlined-container-link" to= '/add-new-portfolio'>Add to portfolio</Link>
                            </div>
                            <div className="col">
                                <Link className="outlined-container-link">Tips/insights</Link>
                            </div>
                            
                        
                        </div>
                </section>
                </div>
            </div>
            
        </section>
        
    )
}
export default QuickActions;