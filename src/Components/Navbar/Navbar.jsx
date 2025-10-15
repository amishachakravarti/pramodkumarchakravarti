import React, { useState } from 'react'
import './Navbar.css'
import logo from '../../assets/footer_logo.png'
import AnchorLink from 'react-anchor-link-smooth-scroll';
import menu_open from '../../assets/menu_open.png'
import menu_close from '../../assets/menu_close.png'
import { useRef } from 'react';
const Navbar = () => {

const[menu,setMenu] = useState("home");
 const menuRef= useRef();

 const openMenu = () =>{
  menuRef.current.style.right="0";
 }
 const closeMenu = () =>{
  menuRef.current.style.right="-350px";
 }

  return (
    <div className='navbar'>
<img  src={logo} alt="" height="70px"width="70px"/>
<img src={menu_open}  onClick={openMenu}alt="" className='nav-mob-open' height="35px" width="35px"/>
<ul ref={menuRef} className='nav-menu'>
  <img src={menu_close} alt="" onClick={closeMenu} className="nav-mob-close"height="35px" width="35px" />
<li><AnchorLink  className='anchor-link' offset={50} href='#home'><p onClick={()=>setMenu("home")}>Home</p></AnchorLink></li>
<li><AnchorLink  className='anchor-link' offset={50} href='#about'><p onClick={()=>setMenu("about")}>About Me</p></AnchorLink></li>
<li><AnchorLink className='anchor-link' offset={50} href='#services'><p onClick={()=>setMenu("services")}>Services</p></AnchorLink></li>
<li><AnchorLink className='anchor-link' offset={50} href='#work'><p onClick={()=>setMenu("work")}>Case Studies</p></AnchorLink></li>
<li><AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("contact")}>Contact</p></AnchorLink></li>
</ul>
<div className="nav-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink></div>
    </div>
  )
}

export default Navbar