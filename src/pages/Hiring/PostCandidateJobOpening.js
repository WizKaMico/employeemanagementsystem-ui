import React, { useContext, useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/SideBar';
import Footer from '../../components/Footer';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import Swal from 'sweetalert2';
import { Editor } from '@tinymce/tinymce-react';
import axios from 'axios';
function useQuery() {
    return new URLSearchParams(useLocation().search);
}

function PostCandidateJobOpening() {
    const query = useQuery();
    const id = query.get("id");
    const { user } = useContext(AuthContext);
    const [jobData, setJobData] = useState(null);
    const [experienceLevel, setExperienceLevel] = useState('fresher');
    const [yearsOfExperience, setYearsOfExperience] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJobData = async () => {
            try {
                const response = await axios.get(`http://localhost/EMS_01/ems-api/api/viewspecificjob?id=${id}`);
                setJobData(response.data[0]);
            } catch (err) {
                console.error('Failed to fetch job data:', err);
            }
        };

        if (id) {
            fetchJobData();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        const payload = {
            job_id: id,
            first_name: formData.get('firstName'),
            last_name: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            qualification: jobData.qualification,
            education_degree: formData.get('educationDegree'),
            current_location: formData.get('currentCityLocation'),
            linkedin_url: formData.get('linkedInProfile'),
            experience_level: experienceLevel,
            years_of_experience: experienceLevel === 'experienced' ? yearsOfExperience : null,
            current_designation: formData.get('currentDesignation') || null,
            current_company: formData.get('companyName') || null,
            notice_period: formData.get('noticePeriod') || null,
            current_salary: formData.get('currentSalary') || null,
            expected_salary: formData.get('expectedSalary') || null,
            internal_referral: formData.get('internalReferral'),
            applicant_remarks: jobDescription,
            created_by: user.id
        };
        console.log('Payload:', payload);
        try {
            const response = await fetch('http://localhost/EMS_01/ems-api/api/candidate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });
            
            const data = await response.json();
            if (data.success) {
                Swal.fire({
                    title: 'Success',
                    text: 'Candidate added successfully',
                    icon: 'success'
                }).then(() => {
                    navigate('/jobopenings');
                });
            } else {
                throw new Error(data.message || 'Failed to add candidate');
            }
        } catch (error) {
            Swal.fire({
                title: 'Error',
                text: error.message,
                icon: 'error'
            });
        }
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
                    <div className="card mb-4">
                        <div className="card-body d-flex justify-content-between align-items-center">
                            <h4 className="mb-0">Hiring Management / Add Candidate</h4>
                            <Link to="/jobopenings" className="btn btn-primary btn-sm my-0 p">Back to Jobs</Link>
                        </div>
                    </div>

                    <div className="row">
                        {/* Candidate Form Column */}
                        <div className="col-md-6 mb-4">
                            <div className="card">
                                <div className="card-header bg-primary text-white">
                                    <h5 className="mb-0">Add Candidate</h5>
                                </div>
                                <div className="card-body">
                                    <form onSubmit={handleSubmit}>
                                        {/* Basic Information */}
                                        <div className="mb-3">
                                            <label className="form-label">Job Applying*</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                value={jobData.job_title}
                                                readOnly
                                            />
                                        </div>
                                        
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">First Name*</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="firstName"
                                                    required
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Last Name*</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="lastName"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Email*</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                name="email"
                                                required
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Phone*</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="phone"
                                                required
                                            />
                                        </div>

                                        {/* Education Information */}
                                        <div className="row">
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Qualification*</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    value={jobData.qualification_name}
                                                    readOnly
                                                />
                                            </div>
                                            <div className="col-md-6 mb-3">
                                                <label className="form-label">Educational Degree*</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    name="educationDegree"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Current Location*</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="currentCityLocation"
                                                required
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">LinkedIn Profile</label>
                                            <input
                                                type="url"
                                                className="form-control"
                                                name="linkedInProfile"
                                                placeholder="https://linkedin.com/in/username"
                                            />
                                        </div>

                                        {/* Experience Level */}
                                        <div className="mb-3">
                                            <label className="form-label">Experience Level*</label>
                                            <div className="d-flex gap-3">
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="experienceLevel"
                                                        id="fresher"
                                                        checked={experienceLevel === 'fresher'}
                                                        onChange={() => setExperienceLevel('fresher')}
                                                    />
                                                    <label className="form-check-label" htmlFor="fresher">
                                                        Fresher
                                                    </label>
                                                </div>
                                                &nbsp;
                                                <div className="form-check">
                                                    <input
                                                        className="form-check-input"
                                                        type="radio"
                                                        name="experienceLevel"
                                                        id="experienced"
                                                        checked={experienceLevel === 'experienced'}
                                                        onChange={() => setExperienceLevel('experienced')}
                                                    />
                                                    <label className="form-check-label" htmlFor="experienced">
                                                        Experienced
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Conditional Experience Fields */}
                                        {experienceLevel === 'experienced' && (
                                            <>
                                                <div className="mb-3">
                                                    <label className="form-label">Years of Experience*</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        value={yearsOfExperience}
                                                        onChange={(e) => setYearsOfExperience(e.target.value)}
                                                        min="1"
                                                        required
                                                    />
                                                </div>
                                                <div className="row">
                                                    <div className="col-md-6 mb-3">
                                                        <label className="form-label">Current Designation*</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="currentDesignation"
                                                            required
                                                        />
                                                    </div>
                                                    <div className="col-md-6 mb-3">
                                                        <label className="form-label">Company Name*</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="companyName"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label">Notice Period*</label>
                                                    <input
                                                        type="text"
                                                        className="form-control"
                                                        name="noticePeriod"
                                                        placeholder="E.g., 1 month"
                                                        required
                                                    />
                                                </div>
                                                <div className="row">
                                                    <div className="col-md-12 mb-3">
                                                        <label className="form-label">Current Salary*</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="currentSalary"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                         <div className=" mb-3">
                                                        <label className="form-label">Expected Salary*</label>
                                                        <input
                                                            type="text"
                                                            className="form-control"
                                                            name="expectedSalary"
                                                            required
                                                        />
                                        </div>

                                        {/* Additional Fields */}
                                        <div className="mb-3">
                                            <label className="form-label">Internal Referral*</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name="internalReferral"
                                                placeholder="Name of employee who referred"
                                                required
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">Applicant Remarks*</label>
                                            <Editor
                                                apiKey="l06dqs5c8j2h5upf1693s8k2v8z7yxo98pfy8t37myrlg8y7"
                                                value={jobDescription}
                                                onEditorChange={setJobDescription}
                                                init={{
                                                    height: 200,
                                                    menubar: false,
                                                    plugins: 'lists link image table code help wordcount',
                                                    toolbar: 'undo redo | formatselect | bold italic | alignleft aligncenter alignright | bullist numlist outdent indent | help'
                                                }}
                                            />
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100 py-2">
                                            Submit Candidate Application
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        {/* Job Details Column */}
                        <div className="col-md-6 mb-4">
                            <div className="card h-100">
                                <div className="card-header bg-primary text-white">
                                    <h5 className="mb-0">{jobData.job_title}</h5>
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
                                    
                                    <h5 className="mb-3"><strong>Job Description</strong></h5>
                                    <div 
                                        className="job-description-content"
                                        dangerouslySetInnerHTML={{ __html: jobData.job_description }} 
                                    />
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

export default PostCandidateJobOpening;