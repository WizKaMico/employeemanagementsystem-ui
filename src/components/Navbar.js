import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Swal from 'sweetalert2';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(true); // toggle state

  const handleLogout = () => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to log out?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, log out',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('auth_user');
        logout();
        Swal.fire('Logged Out', 'You have been logged out.', 'info');
        navigate('/');
      }
    });
  };
  return (
    <nav className="navbar fixed-top navbar-expand-lg navbar-light white scrolling-navbar">
        <div className="container-fluid">
          <a className="navbar-brand waves-effect" href="https://mdbootstrap.com/docs/jquery/" target="_blank" rel="noopener noreferrer">
            <strong className="blue-text">MDB</strong>
          </a>
          <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mr-auto">
              <li className="nav-item active">
                <a className="nav-link waves-effect" href="#">Home <span className="sr-only">(current)</span></a>
              </li>
              <li className="nav-item">
                <a className="nav-link waves-effect" href="https://mdbootstrap.com/docs/jquery/" target="_blank">About MDB</a>
              </li>
              <li className="nav-item">
                <a className="nav-link waves-effect" href="https://mdbootstrap.com/docs/jquery/getting-started/download/" target="_blank">Free download</a>
              </li>
              <li className="nav-item">
                <a className="nav-link waves-effect" href="https://mdbootstrap.com/education/bootstrap/" target="_blank">Free tutorials</a>
              </li>
            </ul>

            <ul className="navbar-nav nav-flex-icons">
              <li className="nav-item">
                <a href="#" className="nav-link border border-light rounded waves-effect" onClick={handleLogout}>
                  <i className="fab fa-github mr-2"></i>Welcome, {user.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
  );
}
