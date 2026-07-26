import "./Navbar.css";
import { CiUser } from "react-icons/ci";
import { IoMenu } from "react-icons/io5";
import { Link } from 'react-router-dom';


export default function Navbar({onToggle}) {
    return(
        <> 
        <nav>
            <div className="logo-box"></div>
            <div className="nav-links">
            <ul>
                <li><link to="/Quize" />Quize</li>
                    <li className="register"><Link to="/Auth"><CiUser className="icon" /></Link></li>
                    <li><IoMenu  className="menu-bar icon" onClick={onToggle}/></li>
            </ul>
            </div>
        </nav>
        </>
    )
}