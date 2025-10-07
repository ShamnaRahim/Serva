import { useEffect } from 'react';
import HomeImage from '../../assets/serva-home.png';
import sample from '../../assets/sample.png'
import caurimage from '../../assets/caur-1.png'
import caurimage2 from'../../assets/caur-2.png'


function CaurosalCustomer(){

     useEffect(() => {
    const myCarousel = document.querySelector('#carouselExampleControls');
    if (myCarousel && window.bootstrap) {
      new window.bootstrap.Carousel(myCarousel, {
        interval: 4000,
        ride: 'carousel',
      });
      console.log('Carousel initialized');
    }
  }, []);
    return(
         <div className="container-fluid p-0">
          <div className="row">
            <div className="col-12 p-0">
            <div className="carousel-wrapper position-relative">
                 {/* ensures full width */}
              <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" data-bs-interval='2000'>
                <div className="carousel-inner">
                  <div className="carousel-item active ">
                    <img
                      src={caurimage}
                      className="carousel-img"
                      alt="Slide 1"
                    />
                  </div>
                  <div className="carousel-item">
                    <img
                      src={caurimage2}
                      className="carousel-img"
                      alt="Slide 2"
                    />
                  </div>
                  <div className="carousel-item">
                    <img
                      src={HomeImage}
                      className="carousel-img"
                      alt="Slide 3"
                    />
                  </div>
                </div>
                
                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleControls"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleControls"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
              </div>
              
            </div>
          </div>
        </div>
    )
}
export default CaurosalCustomer;