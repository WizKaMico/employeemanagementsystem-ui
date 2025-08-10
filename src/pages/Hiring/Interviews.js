import React, { useContext, useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';



function Interviews() {
  const { user } = useContext(AuthContext);
    return (
          <>
           <Navbar />
           <Sidebar />
           <main className="pt-5 mx-lg-5">
              <div className="container-fluid mt-5">
                  <div className="card mb-4 wow fadeIn">
                      <div className="card-body d-sm-flex justify-content-between">
                          <h4 className="mb-2 mb-sm-0 pt-1">
                              <a href="https://mdbootstrap.com/docs/jquery/" target="_blank" rel="noopener noreferrer">Home Page</a>
                                  <span> / </span>
                                  <span>Hiring Management / Interviews</span>
                          </h4>
                              <form className="d-flex justify-content-center">
                                  <input type="search" placeholder="Type your query" aria-label="Search" className="form-control" />
                                  <button className="btn btn-primary btn-sm my-0 p" type="submit">
                                  <i className="fas fa-search"></i>
                                  </button>
                              </form>
                              </div>
                          </div>
          
                          <div className="row wow fadeIn">
                              <div className="col-md-12 mb-4">
                              <div className="card">
                                  <div className="card-body">
                                  {user.email}
                                  {/* Dynamic content goes here */}
                                  </div>
                              </div>
                          </div>
                     </div>
                 </div>
            </main>
           <Footer />
        </>
    )
}

export default Interviews