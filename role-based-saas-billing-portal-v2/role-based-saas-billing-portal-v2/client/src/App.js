import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Billing from "./pages/Billing";
export default function App(){return(
<BrowserRouter>
<nav><Link to="/dashboard">Dashboard</Link> | <Link to="/billing">Billing</Link></nav>
<Routes>
<Route path="/" element={<Login/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/billing" element={<Billing/>}/>
</Routes></BrowserRouter>)}