import { Fa } from 'react-icons'
import { Link } from 'react-router-dom'
import '../../../stylesheet/provider/Dashboard/top-links.css'


function TopLinks(){

    return(
        <section className='row mt-2'>
            
            <div className='col-md-2 tile-contaier'>
                <Link className='tile '>Service offerd</Link>
            </div>
            <div className='col-md-2 tile-contaier'>
               <Link className='tile '>Booking</Link>
            </div>
            <div className='col-md-2 tile-container'>
                <Link className='tile' to='/portfolio' >Protfolio</Link>
            </div>
            <div className='col-md-2 tile-container'>
                <Link className='tile '>Earnings</Link>
            </div>
            <div className='col-md-2 tile-container'>
                <Link className='tile '>Review/Ratings</Link>
            </div>
            <div className='col-md-2 tile-container'>
                <Link className='tile '>Settings</Link>
            </div>
            
        </section>
    )
}
export default TopLinks;