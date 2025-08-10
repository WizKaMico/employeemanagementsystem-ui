import React, { useContext, useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import Select from 'react-select';
import axios from 'axios';
import { Editor } from '@tinymce/tinymce-react';
import Swal from 'sweetalert2';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function UpdatePostJobOpenings() {
  const query = useQuery();
  const id = query.get("id");
  const { user } = useContext(AuthContext);
  const [jobData, setJobData] = useState(null);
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
  const [selectedJobLevel, setSelectedJobLevel] = useState(null);
  const [selectedJobType, setSelectedJobType] = useState(null);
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
        setSkills(skillRes.data.map(skill => ({ value: skill.skill_id, label: skill.skill_name })));
        setJobLevel(jobLevelRes.data.map(joblevel => ({ value: joblevel.joblevel_id, label: joblevel.job_level })));
        setJobType(jobTypeRes.data.map(jobtype => ({ value: jobtype.jobtype_id, label: jobtype.job_type })));
      } catch (err) {
        console.error('Error fetching dropdowns:', err);
      }
    };

    fetchOptions();
  }, []);

  useEffect(() => {
    const fetchJobData = async () => {
      try {
        const response = await axios.get(`http://localhost/EMS_01/ems-api/api/viewspecificjob?id=${id}`);
        const job = response.data[0];
        
        setJobData(job);
        setJobDescription(job.job_description);
        
        // Set selected values for dropdowns
        if (job.department) {
          const dept = departments.find(d => d.value === job.department);
          setSelectedDept(dept);
        }
        
        if (job.status) {
          const status = statuses.find(s => s.value === job.status);
          setSelectedStatus(status);
        }
        
        if (job.work_arrangement) {
          const workArrangement = workarrangements.find(w => w.value === job.work_arrangement);
          setSelectedWorkArrangement(workArrangement);
        }
        
        if (job.qualification) {
          const qualification = qualifications.find(q => q.value === job.qualification);
          setSelectedQualifications(qualification);
        }
        
        if (job.skills) {
          const jobSkills = job.skills.split(',').map(skillId => {
            return skills.find(s => s.value === parseInt(skillId));
          }).filter(Boolean);
          setSelectedSkills(jobSkills);
        }
        
        if (job.job_level) {
          const level = jobLevel.find(l => l.value === job.job_level);
          setSelectedJobLevel(level);
        }
        
        if (job.job_type) {
          const type = jobType.find(t => t.value === job.job_type);
          setSelectedJobType(type);
        }
        
      } catch (err) {
        console.error('Failed to fetch job data:', err);
      }
    };

    if (id) {
      fetchJobData();
    }
  }, [id, departments, statuses, workarrangements, qualifications, skills, jobLevel, jobType]);

  
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!jobData) {
    Swal.fire('Error', 'Job data not loaded', 'error');
    return;
  }

  // Prepare the payload - ensure all values are properly formatted
  const payload = {
    jobTitle: e.target.jobTitle.value,
    openingDate: e.target.jobOpeningDate.value,
    department: Number(selectedDept?.value),
    status: Number(selectedStatus?.value),
    jobOpenings: Number(e.target.jobOpenings.value),
    workArrangement: Number(selectedWorkArrangements?.value),
    location: e.target.location.value,
    qualification: Number(selectedQualifications?.value),
    educationDegree: e.target.educationDegree.value,
    skills: selectedSkills.map(skill => Number(skill.value)), // Array of numbers
    yearsOfExperienceMin: Number(e.target.yearsOfExperienceMin.value),
    yearsOfExperienceMax: Number(e.target.yearsOfExperienceMax.value),
    SalaryOfferMin: Number(e.target.SalaryOfferMin.value),
    SalaryOfferMax: Number(e.target.SalaryOfferMax.value),
    Joblevel: Number(selectedJobLevel?.value),
    JobType: Number(selectedJobType?.value),
    jobDescription: jobDescription,
    created_by: user.id
  };

  try {
    console.log('Submitting payload:', payload); // Debug log

    const response = await fetch(`http://localhost/EMS_01/ems-api/api/updatejob?id=${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
    });

    // First check if the response is OK (status 200-299)
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! status: ${response.status}. Response: ${errorText}`);
    }

    // Parse the response as JSON
    const data = await response.json();
    console.log('Response data:', data);

    if (data.success) {
      Swal.fire({
        title: 'Success',
        text: 'Job posting has been successfully updated',
        icon: 'success',
        confirmButtonText: 'OK'
      }).then(() => {
        // Optional: Redirect after successful update
        // navigate('/jobopenings');
      });
    } else {
      throw new Error(data.message || 'Update failed without specific error message');
    }
  } catch (error) {
    console.error('Update error:', error);
    Swal.fire({
      title: 'Error',
      text: error.message || 'Something went wrong while updating the job',
      icon: 'error',
      confirmButtonText: 'OK'
    });
  }
};

  if (!jobData) {
    return <div>Loading...</div>;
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
                <a href="https://mdbootstrap.com/docs/jquery/" target="_blank" rel="noopener noreferrer">Home Page</a>
                <span> / </span>
                <span>Hiring Management / Update Job Openings</span>
              </h4>
              <div className="d-flex justify-content-center">
                <Link to="/jobopenings" className="btn btn-primary btn-sm my-0 p">Back</Link>
              </div>
            </div>
          </div>
            
          <div className="row wow fadeIn">
            <div className="col-md-12 mb-4">
              <div className="card">
                <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Update Job: <b>{jobData.job_title}</b></h5>
                </div>
                <div className="card-body">
                  <form className="row g-3" onSubmit={handleSubmit}>
                    <div className="col-md-12 mb-3">
                      <label htmlFor="jobTitle" className="form-label">Job Title*</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        id="jobTitle" 
                        name="jobTitle" 
                        defaultValue={jobData.job_title}
                        required
                      />
                    </div>
                    <div className="col-md-12 mb-3">
                      <label htmlFor="jobOpeningDate" className="form-label">Job Opening Date*</label>
                      <input 
                        type="date" 
                        className="form-control" 
                        id="jobOpeningDate" 
                        name="jobOpeningDate" 
                        defaultValue={jobData.job_opening_date}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="department" className="form-label">Department*</label>
                      <Select
                        id="department"
                        options={departments}
                        value={selectedDept}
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
                        value={selectedStatus}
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
                      <input 
                        type="number" 
                        className="form-control" 
                        id="jobOpenings" 
                        name="jobOpenings" 
                        defaultValue={jobData.openings}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="onsiteRemote" className="form-label">On-site/Remote*</label>
                      <Select
                        id="onsiteRemote"
                        options={workarrangements}
                        value={selectedWorkArrangements}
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
                      <input 
                        type="text" 
                        className="form-control" 
                        id="location" 
                        name="location" 
                        defaultValue={jobData.location}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="qualification" className="form-label">Qualification*</label>
                      <Select
                        id="qualification"
                        options={qualifications}
                        value={selectedQualifications}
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
                      <input 
                        type="text" 
                        className="form-control" 
                        id="educationDegree" 
                        name="educationDegree" 
                        defaultValue={jobData.education}
                        required
                      />
                    </div>
                    <div className="col-12 mb-3" style={{ overflow: 'visible', position: 'relative' }}>
                      <label htmlFor="qualification" className="form-label">Select Skills*</label>
                      <Select
                        id="skills"
                        options={skills}
                        value={selectedSkills}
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
                      <input 
                        type="number" 
                        className="form-control" 
                        id="yearsOfExperienceMin" 
                        name="yearsOfExperienceMin" 
                        defaultValue={jobData.experience_min}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3">
                      <label htmlFor="yearsOfExperienceMax" className="form-label">Required Experience (in years max)*</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        id="yearsOfExperienceMax" 
                        name="yearsOfExperienceMax" 
                        defaultValue={jobData.experience_max}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3">
                      <label htmlFor="SalaryOfferMin" className="form-label">Salary Offer (min)*</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        id="SalaryOfferMin" 
                        name="SalaryOfferMin" 
                        defaultValue={jobData.salary_min}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3">
                      <label htmlFor="SalaryOfferMax" className="form-label">Salary Offer (max)*</label>
                      <input 
                        type="number" 
                        className="form-control" 
                        id="SalaryOfferMax" 
                        name="SalaryOfferMax" 
                        defaultValue={jobData.salary_max}
                        required
                      />
                    </div>
                    <div className="col-6 mb-3" style={{ position: 'relative', overflow: 'visible' }}>
                      <label htmlFor="jobLevel" className="form-label">Job Level*</label>
                      <Select
                        id="jobLevel"
                        options={jobLevel}
                        value={selectedJobLevel}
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
                        value={selectedJobType}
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
                      <button type="submit" className="btn btn-primary w-100">Update Job</button>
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

export default UpdatePostJobOpenings;