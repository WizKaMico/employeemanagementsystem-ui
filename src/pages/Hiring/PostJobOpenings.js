import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import { Editor } from '@tinymce/tinymce-react';
import Swal from 'sweetalert2';

function PostJobOpenings() {
  const { user } = useContext(AuthContext);
  const [departments, setDepartments] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [workarrangements, setWorkArrangements] = useState([]);
  const [qualifications, setQualifications] = useState([]);
  const [skills, setSkills] = useState([]);
  const [jobLevel, setJobLevel] = useState([]);
  const [jobType, setJobType] = useState([]);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedWorkArrangements, setSelectedWorkArrangement] = useState(null);
  const [selectedQualifications, setSelectedQualifications] = useState(null);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedJobLevel, setSelectedJobLevel] = useState([]);
  const [selectedJobType, setSelectedJobType] = useState([]);
  const [jobDescription, setJobDescription] = useState('');

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const deptRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewdepartment');
        const statusRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewstatus');
        const workArrangementRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewworkarrangement');
        const qualificationRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewqualification');
        const skillRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewskills');
        const jobLevelRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewjoblevel'); 
        const jobTypeRes = await axios.get('http://localhost/EMS_01/ems-api/api/viewjobtype');
        setDepartments(deptRes.data.map(dept => ({ value: dept.dept_id, label: dept.dept_name })));
        setStatuses(statusRes.data.map(stat => ({ value: stat.status_id, label: stat.status_name })));
        setWorkArrangements(workArrangementRes.data.map(workAr => ({ value: workAr.wa_id, label: workAr.work_arrangement })));
        setQualifications(qualificationRes.data.map(qual => ({ value: qual.qualification_id, label: qual.qualification_name })));
        setSkills(skillRes.data.map(skills => ({ value: skills.skill_id, label: skills.skill_name })));
        setJobLevel(jobLevelRes.data.map(joblevel => ({ value: joblevel.joblevel_id, label: joblevel.job_level })));
        setJobType(jobTypeRes.data.map(jobtype => ({ value: jobtype.jobtype_id, label: jobtype.job_type })));
      } catch (err) {
        console.error('Error fetching dropdowns:', err);
      }
    };

    fetchOptions();
  }, []);


   const handleSubmit = async (e) => {
        e.preventDefault();

         console.log({
            jobTitle: e.target.jobTitle.value,
            openingDate: e.target.jobOpeningDate.value,
            department: selectedDept?.value,
            status: selectedStatus?.value,
            jobOpenings: e.target.jobOpenings.value,
            workArrangement: selectedWorkArrangements?.value,
            location : e.target.location.value,
            qualification : selectedQualifications?.value,
            educationDegree : e.target.educationDegree.value,
            skills: selectedSkills.map(skill => skill.value), // Get selected skill IDs
            yearsOfExperienceMin : e.target.yearsOfExperienceMin.value,
            yearsOfExperienceMax : e.target.yearsOfExperienceMax.value,
            SalaryOfferMin : e.target.SalaryOfferMin.value,
            SalaryOfferMax : e.target.SalaryOfferMax.value,
            Joblevel: selectedJobLevel?.value,
            JobType: selectedJobType?.value,
            jobDescription: jobDescription,
            created_by: user.id
        });
    
        const payload = {
            jobTitle: e.target.jobTitle.value,
            openingDate: e.target.jobOpeningDate.value,
            department: selectedDept?.value,
            status: selectedStatus?.value,
            jobOpenings: e.target.jobOpenings.value,
            workArrangement: selectedWorkArrangements?.value,
            location : e.target.location.value,
            qualification : selectedQualifications?.value,
            educationDegree : e.target.educationDegree.value,
            skills: selectedSkills.map(skill => skill.value),
            yearsOfExperienceMin : e.target.yearsOfExperienceMin.value,
            yearsOfExperienceMax : e.target.yearsOfExperienceMax.value,
            SalaryOfferMin : e.target.SalaryOfferMin.value,
            SalaryOfferMax : e.target.SalaryOfferMax.value,
            Joblevel: selectedJobLevel?.value,
            JobType: selectedJobType?.value,
            jobDescription: jobDescription, 
            created_by: user.id
        };
    
        try {
          const response = await fetch('http://localhost/EMS_01/ems-api/api/job', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
    
          const data = await response.json();
          if (data.success) {
            Swal.fire('Job Posting Added', 'You can now view new added job posting', 'success');
          } else {
            Swal.fire('Error', data.message, 'error');
          }
        } catch (error) {
          console.error('Error:', error);
          Swal.fire('Error', 'Something went wrong!', 'error');
        }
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
                <a href="https://mdbootstrap.com/docs/jquery/" target="_blank" rel="noopener noreferrer">Home Page</a>
                <span> / </span>
                <span>Hiring Management / Post Job Openings</span>
              </h4>
              <form className="d-flex justify-content-center">
                <Link to="/jobopenings" className="btn btn-primary btn-sm my-0 p">Back</Link>
              </form>
            </div>
          </div>
            
          <div className="row wow fadeIn">
            <div className="col-md-12 mb-4">
              <div className="card">
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Create Job Opening</h5>
                </div>
                <div className="card-body">
                  <form className="row g-3" onSubmit={handleSubmit}>
                    <div className="col-md-12 mb-3">
                      <label htmlFor="jobTitle" className="form-label">Job Title*</label>
                      <input type="text" className="form-control" id="jobTitle" name="jobTitle" required/>
                    </div>
                    <div className="col-md-12 mb-3">
                      <label htmlFor="jobOpeningDate" className="form-label">Job Opening Date*</label>
                      <input type="date" className="form-control" id="jobOpeningDate" name="jobOpeningDate" required/>
                    </div>
                    <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="department" className="form-label">Department*</label>
                      <Select
                        id="department"
                        options={departments}
                        onChange={setSelectedDept}
                        placeholder="Select Department..."
                        styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                      />
                    </div>
                    <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="status" className="form-label">Status*</label>
                      <Select
                        id="status"
                        options={statuses}
                        onChange={setSelectedStatus}
                        placeholder="Select Status..."
                        styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                      />
                    </div>
                     <div className="col-6 mb-3">
                      <label htmlFor="jobOpenings" className="form-label">Total Openings*</label>
                      <input type="number" className="form-control" id="jobOpenings" name="jobOpenings" />
                    </div>
                    <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="onsiteRemote" className="form-label">On-site/Remote*</label>
                      <Select
                        id="onsiteRemote"
                        options={workarrangements}
                        onChange={setSelectedWorkArrangement}
                        placeholder="Select Work Arrangement..."
                        styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                      />
                    </div>
                     <div className="col-12 mb-3">
                      <label htmlFor="location" className="form-label">Location*</label>
                      <input type="text" className="form-control" id="location" name="location" required/>
                    </div>
                     <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="qualification" className="form-label">Qualification*</label>
                      <Select
                        id="qualification"
                        options={qualifications}
                        onChange={setSelectedQualifications}
                        placeholder="Select Qualifications..."
                        styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                      />
                    </div>
                     <div className="col-6 mb-3">
                      <label htmlFor="educationDegree" className="form-label">Educational Degree*</label>
                      <input type="text" className="form-control" id="educationDegree" name="educationDegree" required/>
                    </div>
                     <div className="col-12 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                     <label htmlFor="qualification" className="form-label">Select Skills*</label>
                     <Select
                        id="skills"
                        options={skills}
                        isMulti
                        onChange={setSelectedSkills}
                        placeholder="Select Skills..."
                        styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                        />
                    </div>
                     <div className="col-6 mb-3">
                      <label htmlFor="yearsOfExperienceMin" className="form-label">Required Experience (in years min)*</label>
                      <input type="number" className="form-control" id="yearsOfExperienceMin" name="yearsOfExperienceMin" required/>
                    </div>
                    <div className="col-6 mb-3">
                      <label htmlFor="yearsOfExperienceMax" className="form-label">Required Experience (in years max)*</label>
                      <input type="number" className="form-control" id="yearsOfExperienceMax" name="yearsOfExperienceMax" required/>
                    </div>
                    <div className="col-6 mb-3">
                      <label htmlFor="SalaryOfferMin" className="form-label">Salary Offer (min)*</label>
                      <input type="number" className="form-control" id="SalaryOfferMin" name="SalaryOfferMin" required/>
                    </div>
                    <div className="col-6 mb-3">
                      <label htmlFor="SalaryOfferMax" className="form-label">Salary Offer (max)*</label>
                      <input type="number" className="form-control" id="SalaryOfferMax" name="SalaryOfferMax" required/>
                    </div>
                    <div className="col-6 mb-3" style={{ position: 'relative', overflow: 'visible' }}>
                        <label htmlFor="jobLevel" className="form-label">Job Level*</label>
                        <Select
                            id="jobLevel"
                            options={jobLevel}
                            onChange={setSelectedJobLevel}
                            placeholder="Select Job Level..."
                            styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                        />
                        </div>

                        <div className="col-6 mb-3" style={{ position: 'relative', overflow: 'visible' }}>
                        <label htmlFor="jobType" className="form-label">Job Type*</label>
                        <Select
                            id="jobType"
                            options={jobType}
                            onChange={setSelectedJobType}
                            placeholder="Select Job Type..."
                            styles={{
                            container: (provided) => ({
                                ...provided,
                                zIndex: 1,
                                position: 'relative',
                            }),
                            menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                position: 'absolute',
                            }),
                            menuPortal: (base) => ({
                                ...base,
                                zIndex: 9999,
                            }),
                            }}
                            menuPortalTarget={document.body}
                            required
                        />
                    </div>
                    <div className="col-12 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                        <label htmlFor="jobDescription" className="form-label">Job Description*</label>
                        <Editor
                            id="jobDescription"
                            apiKey="l06dqs5c8j2h5upf1693s8k2v8z7yxo98pfy8t37myrlg8y7"
                            value={jobDescription}
                            onEditorChange={(content) => setJobDescription(content)}
                            init={{
                                height: 300,
                                menubar: false,
                                plugins: [
                                    'advlist',
                                    'autolink',
                                    'lists',
                                    'link',
                                    'image',
                                    'charmap',
                                    'preview',
                                    'anchor',
                                    'searchreplace',
                                    'visualblocks',
                                    'code',
                                    'fullscreen',
                                    'insertdatetime',
                                    'media',
                                    'table',
                                    'code',
                                    'help',
                                    'wordcount'
                                ],
                                toolbar:
                                    'undo redo | formatselect | bold italic backcolor | ' +
                                    'alignleft aligncenter alignright alignjustify | ' +
                                    'bullist numlist outdent indent | removeformat | help'
                                }}
                        />
                    </div>

                    <div className="col-12">
                      <button type="submit" className="btn btn-primary w-100">Post Job</button>
                    </div>
                  </form>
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

export default PostJobOpenings;
