import '../../../stylesheet/Admin/mainSection.css'
import { StatsCards } from '../../../components/ui/statsCard';
import { FaUser,FaUserTie,FaFacebookMessenger, } from 'react-icons/fa';
import {MdMiscellaneousServices} from "react-icons/md"
import LineChartComponent from '../../../components/ui/lineChart';
import PiechartComponent from '../../../components/ui/piechart';
import BarChartComponent from '../../../components/ui/barChart';
import Shortcuts from './components/shortcuts';

function AdminHome(){

    const stats = [
        {title: 'Total Customers', count: '0', icon:<FaUser />},
        {title:'Total Providers', count:'0', icon:<FaUserTie/>},
        {title:'Complaints', count:'0', icon:<FaFacebookMessenger />},
        {title:'Service Request', count:'0', icon:<MdMiscellaneousServices />}
    ]

    const growthData = [
    { month: "Jan", customers: 10, providers: 3 },
    { month: "Feb", customers: 25, providers: 8 },
    { month: "Mar", customers: 40, providers: 15 },
    { month: "Apr", customers: 70, providers: 22 },
    { month: "May", customers: 100, providers: 35 },
  ];
  const COLORS = ["#2563EB", "#16A34A", "#F59E0B", "#EF4444"]; 
  const pieData = [
   { name: "Providers", value: 50000,color:'red' },
  { name: "Users", value: 20000 },
  { name: "Ads", value: 10000 },
  ]

  const clrs = [
    "#2563EB", "#16A34A", "#F59E0B", "#EF4444"
  ]

  const barData = [
    { category: "Home Services", value: 500 },
    { category: "Transport", value: 350 },
    { category: "IT Services", value: 200 },
    { category: "Healthcare", value: 120 },
  ]

    return(

        
                <div className='flex flex-col px-4 mt-3 w-full '>
                        <h2>Welcome Admin</h2>
                        <div className='grid grid-cols-1 mt-2 md:grid-cols-4  sm:grid-cols-2 px-5 py-2 gap-4 '>
                        {stats.map((item,index)=>(
                            <StatsCards
                            key={index} 
                            title={item.title}
                            icon={item.icon}
                            value={item.count}
                            />
                        ))}
                    </div>

                    <div className='flex px-4 mt-3'>
                        <Shortcuts />
                    </div>

                    <div className='grid md:grid-cols-3 gap-3 sm:grid-cols-2 '>
                        <div className=''>
                            <LineChartComponent
                            data={growthData}
                            title="User Growth"
                            ></LineChartComponent>
                        </div>
                        <div className=''>
                            <PiechartComponent
                            data={pieData}
                            title="Revenue"
                            color={COLORS}
                            ></PiechartComponent>
                        </div>
                        <div className=''>
                            <BarChartComponent
                            data={barData}
                            title="Most Demanded Categories"
                            color={clrs}
                            ></BarChartComponent>
                        </div>
                    </div>
                </div>    

    )
}

export default AdminHome;
