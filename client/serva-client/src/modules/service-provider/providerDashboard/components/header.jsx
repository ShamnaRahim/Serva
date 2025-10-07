import { Fa } from'react-icons/fa'
import  '../../../../stylesheet/shared/header.css'
import { Link, NavLink } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';
import { FaUser } from 'react-icons/fa';
import { FaCommentDots } from 'react-icons/fa';
import { FaBell } from 'react-icons/fa';

function HeaderProvider(){

    return(
        <header className='dashboard-header mt-1'>
            <div className=''>
                <Link className='ms-2 header-left'>Serva</Link>
            </div>
            <div className='header-right col-auto col-md-auto d-flex justify-content-md-end justify-content-center  gap-lg-8  flex-nowrap'>
                <NavLink to ='/dashboard-provider' className={({isActive})=>
                ` nav-link ${isActive ? "active" : ''}`
                } >
                    <FaHome className='icon' />
                </NavLink>

                <NavLink to ='' className={({isActive})=>
                `nav-link ${isActive ? "active" : ''}`
                }>
                    <FaCommentDots className='icon' />
                </NavLink>

                <NavLink to ='' className={({isActive})=>
                `nav-link ${isActive ? "active" : ''}`
                }>
                    <FaBell className='icon' />
                </NavLink>

                <NavLink to ='' className={({isActive})=>
                `nav-link ${isActive ? "active" : ''}`
                }>
                    <FaUser className='icon' />
                </NavLink>
                
            </div>
        </header>
    )
}
export default HeaderProvider;