import React, { useState, useEffect } from "react";

function CategoryCard() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch((err) => console.error("error fetching services:", err));
  }, []);

  return (
    <div className="container-fluid">
      <div className="row justify-content-start">
        {services.map((service, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card h-70 shadow">
              <img
                src={service.image}
                className="card-img-top"
                alt="..."
                style={{ maxHeight: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{service.title}</h5>
                <p className="card-text">{service.des}</p>
                <a href="#" className="btn btn-danger">
                  See more
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryCard;
