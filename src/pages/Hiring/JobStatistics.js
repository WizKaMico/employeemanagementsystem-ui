import React, { useContext, useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import axios from 'axios';
import {
    createGrid,
    AllCommunityModule,
    ModuleRegistry,
    provideGlobalGridOptions,
    CsvExportModule,
    ClientSideRowModelModule,
    GridStateModule,
    RowSelectionModule,
    ValidationModule,
    themeAlpine,
    themeBalham,
    themeMaterial,
    themeQuartz,
    _setAriaControlsAndLabel
} from 'ag-grid-community';


import {
    ColumnMenuModule,
    ColumnsToolPanelModule,
    ContextMenuModule,
    RowGroupingModule,
} from "ag-grid-enterprise";

import { AllEnterpriseModule } from "ag-grid-enterprise";
provideGlobalGridOptions({ theme: "legacy" });
ModuleRegistry.registerModules([AllCommunityModule, CsvExportModule, ClientSideRowModelModule, GridStateModule, RowSelectionModule, ValidationModule]);

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

function JobStatistics() {
    const query = useQuery();
    const id = query.get("id");
    const { user } = useContext(AuthContext);
    const [jobData, setJobData] = useState(null);
    const navigate = useNavigate();

    // State for AG Grid and modals
    const [rowData, setRowData] = useState([]);
    const [editModal, setEditModal] = useState(false);
    const [calendarModal, setCalendarModal] = useState(false);
    const [editData, setEditData] = useState(null);
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        current_designation: '',
        current_location: ''
    });
    const gridRef = useRef(null);

    // Column definitions for AG Grid
    const columnDefs = [
        { headerName: "Candidate", field: "first_name", flex: 2, minWidth: 50, resizable: true },
        { headerName: "Email", field: "email", flex: 2, minWidth: 50 },
        { headerName: "Phone", field: "phone", flex: 1, minWidth: 50 },
        { headerName: "Designation", field: "current_designation", flex: 1, minWidth: 40 },
        { headerName: "Location", field: "current_location", flex: 2, minWidth: 50 },
        { headerName: "Status", field: "status", flex: 1, minWidth: 30 },
        {
            headerName: "Actions",
            field: "actions",
            minWidth: 300,
            flex: 2,
            cellRenderer: (params) => {
                const container = document.createElement('div');
                container.className = 'd-flex gap-2';

                if(params.data.status === 'DRAFT') {
                    const addInterViewButton = document.createElement('button');
                    addInterViewButton.style.height = '30px';
                    addInterViewButton.className = 'btn btn-sm btn-success';
                    addInterViewButton.innerHTML = '<i class="fas fa-calendar"></i>';
                    addInterViewButton.onclick = () => handleCalendarInvite(params.data);
                    container.appendChild(addInterViewButton);
                }
                

                const editBtn = document.createElement('button');
                editBtn.style.height = '30px';
                editBtn.className = 'btn btn-sm btn-warning';
                editBtn.innerHTML = '<i class="fas fa-edit"></i>';
                editBtn.onclick = () => handleEdit(params.data);

                const deleteBtn = document.createElement('button');
                deleteBtn.style.height = '30px';
                deleteBtn.className = 'btn btn-sm btn-danger';
                deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
                deleteBtn.onclick = () => handleDelete(params.data.candidate_id);

                
                container.appendChild(editBtn);
                container.appendChild(deleteBtn);
                return container;
            }
        }
    ];

    const gridOptions = {
        columnDefs,
        defaultColDef: {
        editable: true,
        minWidth: 100,
        flex: 1,
        },
        suppressExcelExport: true,
        popupParent: document.body,
        domLayout: 'autoHeight',
        pagination: true,
        paginationPageSize: 10,
        paginationPageSizeSelector: [10, 20, 100],
        paginationNumberFormatter: (params) => {
        return "[" + params.value.toLocaleString() + "]";
        },
    };
  

    // In your component's useEffect for resize handling
    useEffect(() => {
        const handleResize = () => {
            const resizeTimeout = setTimeout(() => {
                if (gridRef.current?.api) {
                    gridRef.current.api.sizeColumnsToFit();
                }
            }, 200); // Debounce to prevent excessive resizing

            return () => clearTimeout(resizeTimeout);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        fetchCandidateSpecific();
        fetchJobData();
    }, [id]);

    useEffect(() => {
        if (gridRef.current && rowData.length > 0) {
            gridRef.current.innerHTML = '';
            createGrid(gridRef.current, {
                ...gridOptions,
                rowData,
            });
        }
    }, [rowData]);

    const fetchJobData = async () => {
        try {
            const response = await axios.get(`http://localhost/EMS_01/ems-api/api/viewspecificjob?id=${id}`);
            setJobData(response.data[0]);
        } catch (err) {
            console.error('Failed to fetch job data:', err);
        }
    };

    const fetchCandidateSpecific = () => {
        fetch(`http://localhost/EMS_01/ems-api/api/viewspecificandidatesforjob?id=${id}`)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setRowData(data);
                }
            })
            .catch(err => {
                console.error('Failed to fetch candidates:', err);
            });
    };

    const handleEdit = (candidate) => {
        setEditData(candidate);
        setFormData({
            first_name: candidate.first_name,
            email: candidate.email,
            phone: candidate.phone,
            current_designation: candidate.current_designation,
            current_location: candidate.current_location
        });
        setEditModal(true);
    };

    const handleCalendarInvite = (candidate) => {
        setEditData(candidate);
        console.log(candidate);
        setFormData({
            first_name: candidate.first_name,
            email: candidate.email,
        });
        setCalendarModal(true);
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(`http://localhost/EMS_01/ems-api/api/updatecandidate?id=${editData.candidate_id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    updated_by: user.id
                }),
            });

            const data = await response.json();
            if (data.success) {
                Swal.fire('Updated!', 'Candidate has been updated.', 'success');
                setEditModal(false);
                fetchCandidateSpecific();
            } else {
                Swal.fire('Error', data.message || 'Update failed', 'error');
            }
        } catch (err) {
            console.error(err);
            Swal.fire('Error', 'Server error', 'error');
        }
    };

    const handleDelete = (candidateId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'This action cannot be undone.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    const res = await fetch(`http://localhost/EMS_01/ems-api/api/deletecandidate?id=${candidateId}`, {
                        method: 'DELETE'
                    });
                    const data = await res.json();
                    if (data.success) {
                        Swal.fire('Deleted!', 'Candidate has been deleted.', 'success');
                        fetchCandidateSpecific();
                    } else {
                        Swal.fire('Error', data.message || 'Delete failed', 'error');
                    }
                } catch (err) {
                    console.error(err);
                    Swal.fire('Error', 'Server error', 'error');
                }
            }
        });
    };

    if (!jobData) {
        return <div className="text-center py-5">Loading job details...</div>;
    }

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
                                    Back
                                </Link>

                                <Link
                                    to={{
                                        pathname: '/postcandidatejobopening',
                                        search: `?id=${id}`,
                                        state: { fromDashboard: true } // optional additional state
                                    }}
                                    className="btn btn-primary btn-sm my-0 p"
                                >
                                    Add Candidate
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        {/* Job Details Column */}
                        <div className="col-md-12 mb-4">
                            <div className="card h-100">
                                <div className="card-header bg-primary text-white">
                                    <h5 className="mb-0">Role : {jobData.job_title}</h5>
                                </div>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between mb-4">
                                        <div className="text-center">
                                            <h4 className="mb-1">{jobData.candidate_count}</h4>
                                            <small className="text-muted">Candidates</small>
                                        </div>
                                        <div className="text-center">
                                            <h4 className="mb-1">0</h4>
                                            <small className="text-muted">Positions Filled</small>
                                        </div>
                                        <div className="text-center">
                                            <h4 className="mb-1">{jobData.salary_min} - {jobData.salary_max}</h4>
                                            <small className="text-muted">Salary Range</small>
                                        </div>
                                    </div>
                                    <hr className="my-3" />
                                </div>
                            </div>
                        </div>

                        {/* Candidate List Column */}
                        <div className="col-md-12 mb-4">
                            <div className="card">
                                <div className="card-header bg-primary text-white">
                                    <h5 className="mb-0">Candidate List</h5>
                                </div>
                                <div className="card-body">
                                    {rowData.length === 0 ? (
                                        <p>No candidates found for this job.</p>
                                    ) : (
                                        <div
                                            id="myGrid"
                                            ref={gridRef}
                                            className="ag-theme-alpine ag-grid-box"
                                        ></div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Calendar Invite Modal */}
            {calendarModal && (
                <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Invite Candidate | <b>{formData.email}</b> </h5>
                                <button type="button" className="close" onClick={() => setCalendarModal(false)}>
                                    <span>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">

                            </div>
                        </div>
                    </div>
                </div>

            )}
            {/* Edit Candidate Modal */}
            {editModal && (
                <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Candidate</h5>
                                <button type="button" className="close" onClick={() => setEditModal(false)}>
                                    <span>&times;</span>
                                </button>
                            </div>
                            <div className="modal-body">
                                <form onSubmit={handleUpdate}>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label>Full Name</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="first_name"
                                                    value={formData.first_name}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label>Email</label>
                                                <input
                                                    type="email"
                                                    className="form-control"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label>Phone</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label>Current Designation</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="current_designation"
                                                    value={formData.current_designation}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label>Current Location</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="current_location"
                                                    value={formData.current_location}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" onClick={() => setEditModal(false)}>Close</button>
                                        <button type="submit" className="btn btn-primary">Save Changes</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <Footer />
        </>
    )
}

export default JobStatistics;