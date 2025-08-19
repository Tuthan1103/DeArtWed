import React from 'react';
import '../styles/Navbar.css';
import logo from '../image/logo1.png';
import { FaPodcast, FaNewspaper, FaFireAlt, FaBriefcase } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="my-navbar">
      {/* Phần trên của Navbar */}
      <div className="my-navbar-top">
        <ul className="my-navbar-links">
          <li>
            <img src={logo} alt="Logo" className="logo-img" />
          </li>
          <li>
            <FaPodcast className="icon" />
            <a href="/">Podcast</a>
          </li>
          <li>
            <FaNewspaper className="icon" />
            <a href="/">Mới nhất</a>
          </li>
          <li>
            <FaFireAlt className="icon" />
            <a href="/">Sôi nổi</a>
          </li>
          <li>
            <FaBriefcase className="icon" />
            <a href="/">Portfolio</a>
          </li>
        </ul>
      </div>
      
      {/* Phần dưới của Navbar */}
      <div className="my-navbar-bottom">
        <ul className="my-navbar-bottom-links">
          <li><a href="/">Trang chủ</a></li>
          <li><a href="/">Dự án</a></li>
          <li><a href="/">Liên hệ</a></li>
          <li><a href="/">Giới thiệu</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
