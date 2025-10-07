import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import homeImage from '../../assets/serva-home.png';

function Home() {
  return (
    <div
      style={{
        backgroundColor: '#e7ecf5ff',
        position: 'relative',
        textAlign: 'center',
        color: 'black',
      }}
      className="d-flex justify-content-center align-items-center vh-100"
    >
      {/* Background Image */}
      <img
        className="img-fluid position-absolute top-0 start-0 w-100 h-100"
        src={homeImage}
        style={{ objectFit: 'cover', opacity: 0.3, zIndex: 0 }}
        alt="background"
      />

      {/* Content on top */}
      <div style={{ zIndex: 1 }}>
        <h1 className="mb-4" style={{fontSize:90, fontStyle:'italic'}}>Welcome to Serva</h1>
        <Link to="/select-user" className="btn btn-success">
          Get started
        </Link>
      </div>
    </div>
  );
}

export default Home;
