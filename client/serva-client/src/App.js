import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import HomePage from './modules/General/home'
import SignupPage from './modules/General/signup-customer'
import LoginPage from './modules/General/login-customer'
import DashboardCus from './modules/customer/dashboard-customer'
import AdminHomePage from './modules/Admin/Dashboard/Dashboard-admin'
import SelectUser from './modules/General/select-user'
import DashboardProv from './modules/service-provider/providerDashboard/dashboard-provider'
import Profile from'./modules/service-provider/profile/profile'
import PortfolioPage from './modules/service-provider/providerDashboard/pages/portfolio'
import AddNewPortfolio from './modules/service-provider/providerDashboard/pages/portfolio-add';
import AdminLogin from './modules/Admin/login';
import UserDetails from './modules/Admin/Dashboard/pages/user-details';
import AdminLayout from './components/layouts/adminLayout';

function HomeScreen(){
  return(
    <HomePage />
  )
}

function Signup(){
 return(
  <SignupPage />
 )
}
function Login(){
  return(
    <LoginPage />
  )
}
function Dashboard(){
return(
  <DashboardCus />
)
}

function AdminHomeScreen(){
return(
  <AdminHomePage />
)
}

function SelectUserScreen(){
  return(
    <SelectUser />
  )
}
function DashboardProvider(){
  return(
    <DashboardProv />
  )
}

function ProfileProvider(){
  return(
    <Profile />
  )
}

function Portfolio(){
  return(
    <PortfolioPage />
  )
}
function AddPortfolio(){
  return(
    <AddNewPortfolio />
  )
}
function AdminLoginPage(){
  return(
    <AdminLogin />
  )
}
function AdminLayoutPage(){
  return(
    <AdminLayout />
  )
}
function UserDetailsAdmin(){
  return(
    <UserDetails></UserDetails>
  )
}


function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<HomeScreen />}></Route>
        <Route path='/select-user' element={<SelectUserScreen />}></Route>
        <Route path='/start' element={<Signup />}></Route>
       <Route path='/login' element={<Login />}></Route>
       <Route path='/signup' element = {<Signup />}></Route>
       <Route path='/dashboard-customer' element = {<Dashboard />} ></Route>
       <Route path='/dashboard-provider' element = {<DashboardProvider />}></Route>
       <Route path='/provider-profile' element = { <ProfileProvider />}></Route>
       <Route path='/portfolio' element = {<Portfolio />}></Route>
       <Route path='/add-new-portfolio' element = { <AddPortfolio />}></Route>
      <Route path='/admin/login' element = { <AdminLoginPage />}></Route>
       <Route path='/admin' element={<AdminLayoutPage />}>
       <Route index element={<AdminHomePage />}></Route>
       <Route path='/admin/user-details' element={ 
        <UserDetailsAdmin></UserDetailsAdmin>
      }>
      </Route>
       </Route>
      </Routes>
    </Router>
  );
}

export default App;
