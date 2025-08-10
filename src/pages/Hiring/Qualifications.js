// ...[Your existing imports]
import React, { useContext, useState, useEffect, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import Swal from 'sweetalert2';
import { AuthContext } from '../../context/AuthContext';

import {
  createGrid,
  AllCommunityModule,
  ModuleRegistry,
  provideGlobalGridOptions,
  CsvExportModule,
  themeBalham,
} from 'ag-grid-community';

provideGlobalGridOptions({ theme: "legacy" });
ModuleRegistry.registerModules([AllCommunityModule, CsvExportModule]);

function Qualifications() {
  const { user } = useContext(AuthContext);

    const [showModal, setShowModal] = useState(false);
    const [editModal, setEditModal] = useState(false); // ✅ NEW
    const [editData, setEditData] = useState(null);     // ✅ NEW
    const [qualificationName, setQualificationName] = useState('');
    const [qualificationDescription, setQualificationDescription] = useState('');
    const [rowData, setRowData] = useState([]);
  
    const gridRef = useRef(null);
  
    const columnDefs = [
    { headerName: "ID", field: "qualification_id" },
    { headerName: "Qualification Name", field: "qualification_name" },
    { headerName: "Qualification Description", field: "qualification_description" },
    { headerName: "Created By", field: "creator" },
    { headerName: "Date Created", field: "date_created" },
    {
      headerName: "Actions",
      field: "actions",
      cellRenderer: (params) => {
        const container = document.createElement('div');
        container.className = 'd-flex gap-2';
  
        const editBtn = document.createElement('button');
        editBtn.style.height = '30px';
        editBtn.className = 'btn btn-sm btn-warning';
        editBtn.innerHTML = '<i class="fas fa-edit"></i>';
        editBtn.onclick = () => handleEdit(params.data);
  
        const deleteBtn = document.createElement('button');
        deleteBtn.style.height = '30px';
        deleteBtn.className = 'btn btn-sm btn-danger';
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
        deleteBtn.onclick = () => handleDelete(params.data.qualification_id);
  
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
  
  
  
    useEffect(() => {
      fetchQualification();
    }, []);
  
    useEffect(() => {
      if (gridRef.current && rowData.length > 0) {
        gridRef.current.innerHTML = '';
        createGrid(gridRef.current, {
          ...gridOptions,
          rowData,
          });
      }
    }, [rowData]);
  
    const fetchQualification = () => {
      fetch('http://localhost/EMS_01/ems-api/api/viewqualification')
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) {
            setRowData(data);
          } 
        })
        .catch(err => {
          console.error('Failed to fetch skills:', err);
        });
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
  
      const payload = {
        qualification_name: qualificationName,
        qualification_description: qualificationDescription,
        created_by: user.id,
      };
  
      try {
        const response = await fetch('http://localhost/EMS_01/ems-api/api/qualification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
  
        const data = await response.json();
        if (data.success) {
          Swal.fire('Qualification Added', 'You can now view new added qualification', 'success');
          setShowModal(false);
          setQualificationName('');
          setQualificationDescription('');
          fetchQualification();
        } else {
          Swal.fire('Error', data.message, 'error');
        }
      } catch (error) {
        console.error('Error:', error);
        Swal.fire('Error', 'Something went wrong!', 'error');
      }
    };
  
    const handleEdit = (qualification) => {
      setEditData(qualification);
      setQualificationName(qualification.qualification_name);
      setQualificationDescription(qualification.qualification_description);
      setEditModal(true);
    };
  
    const handleUpdate = async (e) => {
      e.preventDefault();
      const payload = {
        qualification_name: qualificationName,
        qualification_description: qualificationDescription,
        created_by: user.id
      };
  
      try {
        const response = await fetch(`http://localhost/EMS_01/ems-api/api/updatequalification?id=${editData.qualification_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
  
        const data = await response.json();
        if (data.success) {
          Swal.fire('Updated!', 'Qualification has been updated.', 'success');
          setEditModal(false);
          setEditData(null);
          fetchQualification();
        } else {
          Swal.fire('Error', data.message || 'Update failed', 'error');
        }
      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Server error', 'error');
      }
    };
  
    const handleDelete = (qualificationId) => {
      Swal.fire({
        title: 'Are you sure?',
        text: 'This action cannot be undone.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Yes, delete it!',
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            const res = await fetch(`http://localhost/EMS_01/ems-api/api/deletequalification?id=${qualificationId}`, {
              method: 'DELETE'
            });
            const data = await res.json();
            if (data.success) {
              Swal.fire('Deleted!', 'Qualification has been deleted.', 'success');
              fetchQualification();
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
                         <span>Hiring Management / Qualifications</span>
                       </h4>
                       <div className="d-flex justify-content-center">
                         <button  className="btn btn-primary btn-sm my-0 p" onClick={() => setShowModal(true)}>
                             Add Qualifications
                         </button>
                       </div>
                     </div>
                   </div>
                   <div className="row wow fadeIn">
                     <div className="col-md-12 mb-4">
                       <div className="card">
                         <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                           <h5 className="mb-0">Qualification</h5>
                         </div>
                         <div className="card-body grid-container">
                            {rowData.length === 0 ? (
                                <p>No Qualifications Found.</p>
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
         
               {/* Add Skill Modal */}
               {showModal && (
                 <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                   <div className="modal-dialog">
                     <div className="modal-content">
                       <form onSubmit={handleSubmit}>
                         <div className="modal-header">
                           <h5 className="modal-title">Add Qualifications</h5>
                           <button type="button" className="btn-close" style={{border:"none",backgroundColor:"transparent"}} onClick={() => setShowModal(false)}><i className="fas fa-times me-2"></i></button>
                         </div>
                         <div className="modal-body">
                           <div className="mb-3">
                             <label className="form-label">Qualification Name</label>
                             <input type="text" className="form-control" value={qualificationName} onChange={(e) => setQualificationName(e.target.value)} required />
                           </div>
                           <div className="mb-3">
                             <label className="form-label">Qualification Description</label>
                             <textarea className="form-control" value={qualificationDescription} onChange={(e) => setQualificationDescription(e.target.value)} required />
                           </div>
                         </div>
                         <div className="modal-footer">
                           <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                           <button type="submit" className="btn btn-primary">Save Qualification</button>
                         </div>
                       </form>
                     </div>
                   </div>
                 </div>
               )}
         
               {/* ✅ Edit Skill Modal */}
               {editModal && (
                 <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                   <div className="modal-dialog">
                     <div className="modal-content">
                       <form onSubmit={handleUpdate}>
                         <div className="modal-header">
                           <h5 className="modal-title">Edit Qualifications</h5>
                           <button type="button" className="btn-close" onClick={() => setEditModal(false)}><i className="fas fa-times me-2"></i></button>
                         </div>
                         <div className="modal-body">
                           <div className="mb-3">
                             <label className="form-label">Qualification Name</label>
                             <input type="text" className="form-control" value={qualificationName} onChange={(e) => setQualificationName(e.target.value)} required />
                           </div>
                           <div className="mb-3">
                             <label className="form-label">Qualification Description</label>
                             <textarea className="form-control" value={qualificationDescription} onChange={(e) => setQualificationDescription(e.target.value)} required />
                           </div>
                         </div>
                         <div className="modal-footer">
                           <button type="button" className="btn btn-secondary" onClick={() => setEditModal(false)}>Cancel</button>
                           <button type="submit" className="btn btn-primary">Update Qualification</button>
                         </div>
                       </form>
                     </div>
                   </div>
                 </div>
               )}
         
               <Footer />
             </>
    )
}

export default Qualifications