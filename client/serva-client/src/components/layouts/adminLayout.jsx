import { Outlet } from "react-router-dom";
import AdminHeader from "../../modules/Admin/Dashboard/components/admin-header";
import SideBar from "../../modules/Admin/Dashboard/components/sidebar";

export default function AdminLayout(){

    return(
        <section className='main-section'>
                <AdminHeader />
                <div className="flex">
                    <div className='flex'>
                        <SideBar />
                        <main className="">
                            <Outlet />
                        </main>
                    </div>
                </div>
        </section>            
    )
}