import React, { useState, useContext } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';


export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      console.log({email,password})
      const res = await axios.post('http://localhost/EMS_01/ems-api/api/login', { email, password });
      if (res.data.success) {
        login(res.data.user);
        Swal.fire('Success', 'Logged in!', 'success');
        navigate('/dashboard');
      } else {
        Swal.fire('Error', res.data.message, 'error');
      }
    } catch {
      Swal.fire('Error', 'Server error', 'error');
    }
  };

  return (
    <>
     <div className="container col-md-4 mt-5 mx-auto">
        <div className="card">
            <div className="card-header">
            <h3>Login</h3>
            </div>
            <div className="card-body">
                <div className="mb-3 row">
                    <div className="col-sm-12">
                      <input type="email" className="form-control mb-2" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                </div>
                <div className="mb-3 row">
                    <div className="col-sm-12">
                      <input type="password" className="form-control mb-2" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                    </div>
                </div>
                <div className="mb-3 row">
                    <div className="col-sm-12">
                      <button className="btn btn-primary w-100" onClick={handleLogin}>Login</button>
                    </div>
                </div>
            </div>
            <div className="card-footer text-muted">
                <p className="mt-3">Don't have an account? <Link to="/register">Register</Link></p>
            </div>
        </div>
    </div>
    </>
  );
}
