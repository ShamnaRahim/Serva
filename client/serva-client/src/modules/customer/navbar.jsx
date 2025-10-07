import { NavLink } from 'react-router-dom';
import {Link} from 'react-router-dom';



function CustomerNavbar() {

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-success ">
      <div className="container-fluid">
        <Link 
          className="navbar-brand" 
          to="#"
          style={{ fontSize: '3rem' }}
        >
          SERVA
        </Link>
        <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
            <span className="navbar-toggler-icon"></span>
        </button>


    <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* ✅ Use ms-auto to push items to the right */}
          
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-5">

    <li className="nav-item">
      <Link className="nav-link active text-white" to="#" onClick=''>Home</Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link active" to="#">My Bookings</Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link active" to="#">Favourites</Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link active" to="#">Notifications</Link>
    </li>
    <li className="nav-item">
      <Link className="nav-link active" to="#">Chats</Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link active" to="#">Support / Help</Link>
    </li>

    <li className="nav-item">
      <Link className="nav-link active" to="#">My Profile</Link>
    </li>

    
    <li className="nav-item">
      <Link className="nav-link active" to="#">Logout</Link>
    </li>

</ul>

        </div>
      </div>
    </nav>
  );
}

export default CustomerNavbar;
