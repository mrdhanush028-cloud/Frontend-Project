import {useState} from "react";
import "./Header.css";
function Header() {

    const[open,setOpen]=useState(false);

return (
        <>
        <div  className="custom-navbar navbar navbar-expand-lg bg-white sticky-top shadow-md">
            <div className="dropdow">
                <img src="https://cdn.shopify.com/s/files/1/0624/7065/2146/files/Burger_Menu.png?v=1681390129" height="30" width="30" className="menu-icon"
                onClick={()=>setOpen(true)}/>

                {open &&<div className="overlay" onClick={()=>setOpen(false)}/>}

                    <div className={`side-menu ${open? "open":""}`}>
                        <span className="close-btn" onClick={()=>setOpen(false)}>X</span>
                <ul>
                    <li>Rewards Program</li>
                    <li>Order Now</li>
                    <li>Partner With Us</li>
                    <li>About Us</li>
                    <li>Our Stores</li>
                </ul>
                </div>
            </div>
            <div className="navhead"><img src="https://cdn.shopify.com/s/files/1/0624/7065/2146/files/Main_Logo.png?v=1681288046" height="40" width="250"></img> </div>
            <div className="navbtn">
                <button type="button" className="btn btn-lg pink-btn"><b><a href="Task3.js">ORDER NOW</a></b></button>
            </div>
                <button type="button" className="btn btn-lg pink-btn"><b>REWARDS PROGRAM</b></button>
            
        </div>
        </>
        );
}
export default Header;