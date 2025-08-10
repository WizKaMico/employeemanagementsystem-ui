import React, { useContext, useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

function JobOpenings() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [openMenuIndex, setOpenMenuIndex] = useState(null);
  

  const handleDelete = (jobId) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost/EMS_01/ems-api/api/deletejob?id=${jobId}`, {
          method: 'DELETE',
        })
          .then((response) => response.json())
          .then(() => {
            Swal.fire('Deleted!', 'The job has been deleted.', 'success');
            setJobs((prev) => prev.filter((job) => job.job_id !== jobId));
          });
      }
    });
  };

 useEffect(() => {
    fetch('http://localhost/EMS_01/ems-api/api/viewjob')
        .then((response) => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
        })
        .then((data) => {
        // Ensure we always set an array, even if data is null/undefined
        setJobs(Array.isArray(data) ? data : []);
        })
        .catch((error) => {
        console.error('Error fetching jobs:', error);
        setJobs([]); // Set to empty array on error
        });
    }, []);

  // Handles clicking outside the open menu to close it
  const menuRefs = useRef([]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openMenuIndex !== null &&
        menuRefs.current[openMenuIndex] &&
        !menuRefs.current[openMenuIndex].contains(event.target)
      ) {
        setOpenMenuIndex(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openMenuIndex]);

  return (
    <>
      <Navbar />
      <Sidebar />
      <main className="pt-5 mx-lg-5">
        <div className="container-fluid mt-5">
          <div className="card mb-4 wow fadeIn">
            <div className="card-body d-sm-flex justify-content-between">
              <h4 className="mb-2 mb-sm-0 pt-1">
                <a href="#">Home Page</a>
                <span> / </span>
                <span>Hiring Management / Job Openings</span>
              </h4>
              <div className="d-flex justify-content-center">
               <Link to="/postjobopenings" className="btn btn-primary btn-sm my-0 p">
                    Post Job Opening
                  </Link>
              </div>
            </div>
          </div>

          <div className="row wow fadeIn">
            <div className="col-md-12 mb-4">
              <div className="card">
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Job Openings</h5>
                </div>
                <div className="card-body">
                  <div className="row">
                    {jobs.length === 0 ? (
                      <div className="col-12">
                        <p>No job openings found.</p>
                      </div>
                    ) : (
                      jobs.map((job, index) => (
                        <div className="col-md-4 mb-4" key={index}>
                          <div className="card shadow-sm border-0 rounded p-3 h-100">
                            <div className="d-flex justify-content-between align-items-start">
                              <div>
                                <h6 className="fw-bold mb-1">
                                <Link to={{
                                pathname: '/jobstatistics',
                                search: `?id=${job.job_id}`,
                                style: { textDecoration: 'none', color: 'inherit' }
                                }}>
                                  {job.job_title}
                                </Link>
                                </h6>
                                <span className="badge bg-info text-dark small">
                                  {job.status_name || 'Active'}
                                </span>
                              </div>
                              <div className="d-flex align-items-center gap-2">
                                {/* <i className="fas fa-users text-muted"></i> */}
                                <Link to={{
                                pathname: '/postcandidatejobopening',
                                search: `?id=${job.job_id}`
                                }}>
                                <i className="fas fa-users text-muted"></i>
                                </Link>
                                &nbsp;&nbsp;
                                <div
                                  className="ms-2 position-relative"
                                  ref={(el) => (menuRefs.current[index] = el)}
                                >
                                  <i
                                    className="fas fa-ellipsis-v text-muted"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() =>
                                      setOpenMenuIndex(
                                        openMenuIndex === index ? null : index
                                      )
                                    }
                                  ></i>

                                  {openMenuIndex === index && (
                                    <div
                                      className="position-absolute bg-white border shadow-sm p-2 rounded"
                                      style={{
                                        top: '20px',
                                        right: 0,
                                        zIndex: 1000,
                                      }}
                                    >
                                      <div
                                        className="dropdown-item"
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => {
                                          setOpenMenuIndex(null);
                                          navigate(
                                            `/updatepostjobopenings?id=${job.job_id}`
                                          );
                                        }}
                                      >
                                        <i className="fas fa-edit text-muted"></i>{' '}
                                        Edit
                                      </div>
                                      <div
                                        className="dropdown-item"
                                        style={{ cursor: 'pointer' }}
                                        onClick={() => {
                                          setOpenMenuIndex(null);
                                          handleDelete(job.job_id);
                                        }}
                                      >
                                        <i className="fas fa-trash text-muted"></i>{' '}
                                        Delete
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Candidate + Position filled boxes */}
                            <div className="d-flex justify-content-between mt-4 gap-5">
                              <div className="bg-light rounded p-3 text-center w-50">
                                <h5 className="mb-0">{job.candidate_count}</h5>
                                <small className="text-muted">Candidate</small>
                              </div>
                              &nbsp;
                              <div className="bg-light rounded p-3 text-center w-50">
                                <h5 className="mb-0">0</h5>
                                <small className="text-muted">
                                  Positions Filled
                                </small>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default JobOpenings;
