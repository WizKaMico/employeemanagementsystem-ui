import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      console.log({email,password})
      const res = await axios.post('http://localhost/EMS_01/ems-api/api/register', { email, password });
      if (res.data.success) {
        Swal.fire('Registered', 'You can now log in.', 'success');
        navigate('/');
      } else {
        Swal.fire('Error', res.data.message, 'error');
      }
    } catch {
      Swal.fire('Error', 'Server error', 'error');
    }
  };

  return (
    <div className="container mt-5 col-md-4">
            <div className="card">
                <div className="card-header">
                 <h3>Register</h3>
                </div>
                <div className="card-body">
                    <div className="mb-3 row">
                        <div className="col-sm-12">
                         <input type="email" className="form-control mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                        </div>
                    </div>
                    <div class="mb-3 row">
                        <div className="col-sm-12">
                          <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                        </div>
                    </div>
                    <div class="mb-3 row">
                        <div className="col-sm-12">
                           <button className="btn btn-primary w-100" onClick={handleRegister}>Register</button>
                        </div>
                    </div>
                </div>
                <div className="card-footer text-muted">
                    <p className="mt-3">Already have an account? <Link to="/">Login</Link></p>
                </div>
            </div>
        </div>
  );
}

export default Register;
