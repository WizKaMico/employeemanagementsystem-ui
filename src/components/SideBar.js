import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const [open, setOpen] = useState({});
  const [activeLink, setActiveLink] = useState('');
  const location = useLocation();

  // Map each section to its routes
  const sectionRoutes = {
    hiring: ['/skills', '/qualifications', '/jobopenings', '/jobstatistics', '/postjobopenings', '/updatepostjobopenings', '/postcandidatejobopening', '/interviews', '/candidates', '/calendar'],
    staff: ['/departments', '/designation', '/holidays', '/notice', '/policies', '/investment'],
    leave: ['/leave-request', '/leave-application', '/leave-types'],
    reimbursement: ['/reimbursement-history', '/pending-reimbursement', '/reimbursement-request'],
    payroll: ['/payroll-history', '/create-payroll'],
  };

  useEffect(() => {
    const currentPath = location.pathname;
    setActiveLink(currentPath);

    // Auto-expand the section that contains the current route
    const updatedOpen = {};
    for (const section in sectionRoutes) {
      if (sectionRoutes[section].includes(currentPath)) {
        updatedOpen[section] = true;
      }
    }
    setOpen(updatedOpen);
  }, [location.pathname]);

  const toggleCollapse = (key) => {
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleLinkClick = (path) => {
    setActiveLink(path);
  };

  const linkStyle = (path) => ({
    textDecoration: 'none',
    color: activeLink === path ? 'white' : 'black',
    backgroundColor: activeLink === path ? '#007bff' : 'transparent',
  });

  return (
    <div className="sidebar-fixed position-fixed">
      <a className="logo-wrapper waves-effect" href="#">
        <img src="https://mdbootstrap.com/img/logo/mdb-email.png" className="img-fluid" alt="Logo" />
      </a>

      <div className="list-group list-group-flush">
        <Link to="/dashboard" onClick={() => handleLinkClick('/dashboard')} className="list-group-item list-group-item-action" style={linkStyle('/dashboard')}>
          <i className="fas fa-chart-pie me-2"></i> Dashboard
        </Link>

        {/* Hiring Management */}
        <div className="list-group-item list-group-item-action" onClick={() => toggleCollapse('hiring')}>
          <i className="fas fa-user me-2"></i> Hiring Management
        </div>
        {open.hiring && (
          <div className="ps-4">
            <Link to="/skills" onClick={() => handleLinkClick('/skills')} className="list-group-item" style={linkStyle('/skills')}>Skills</Link>
            <Link to="/qualifications" onClick={() => handleLinkClick('/qualifications')} className="list-group-item" style={linkStyle('/qualifications')}>Qualifications</Link>
            <Link to="/jobopenings" onClick={() => handleLinkClick('/jobopenings')} className="list-group-item" style={linkStyle('/jobopenings')}>Job Openings</Link>
            <Link to="/interviews" onClick={() => handleLinkClick('/interviews')} className="list-group-item" style={linkStyle('/interviews')}>Interviews</Link>
            <Link to="/candidates" onClick={() => handleLinkClick('/candidates')} className="list-group-item" style={linkStyle('/candidates')}>All Candidates</Link>
            <Link to="/calendar" onClick={() => handleLinkClick('/calendar')} className="list-group-item" style={linkStyle('/calendar')}>Calendar</Link>
          </div>
        )}

        {/* Staff Management */}
        <div className="list-group-item list-group-item-action" onClick={() => toggleCollapse('staff')}>
          <i className="fas fa-table me-2"></i> Staff Management
        </div>
        {open.staff && (
          <div className="ps-4">
            <Link to="/departments" onClick={() => handleLinkClick('/departments')} className="list-group-item" style={linkStyle('/departments')}>Departments</Link>
            <Link to="/designation" onClick={() => handleLinkClick('/designation')} className="list-group-item" style={linkStyle('/designation')}>Designation</Link>
            <Link to="/holidays" onClick={() => handleLinkClick('/holidays')} className="list-group-item" style={linkStyle('/holidays')}>Holidays</Link>
            <Link to="/notice" onClick={() => handleLinkClick('/notice')} className="list-group-item" style={linkStyle('/notice')}>Notice</Link>
            <Link to="/policies" onClick={() => handleLinkClick('/policies')} className="list-group-item" style={linkStyle('/policies')}>Policies</Link>
            <Link to="/investment" onClick={() => handleLinkClick('/investment')} className="list-group-item" style={linkStyle('/investment')}>Investment Declaration</Link>
          </div>
        )}

        <Link to="/employees" onClick={() => handleLinkClick('/employees')} className="list-group-item list-group-item-action" style={linkStyle('/employees')}>
          <i className="fas fa-map me-2"></i> Employees
        </Link>

        {/* Leave Management */}
        <div className="list-group-item list-group-item-action" onClick={() => toggleCollapse('leave')}>
          <i className="fas fa-money-bill-alt me-2"></i> Leave Management
        </div>
        {open.leave && (
          <div className="ps-4">
            <Link to="/leave-request" onClick={() => handleLinkClick('/leave-request')} className="list-group-item" style={linkStyle('/leave-request')}>Leave Request</Link>
            <Link to="/leave-application" onClick={() => handleLinkClick('/leave-application')} className="list-group-item" style={linkStyle('/leave-application')}>Leave Application</Link>
            <Link to="/leave-types" onClick={() => handleLinkClick('/leave-types')} className="list-group-item" style={linkStyle('/leave-types')}>Leave Types</Link>
          </div>
        )}

        <Link to="/attendance" onClick={() => handleLinkClick('/attendance')} className="list-group-item list-group-item-action" style={linkStyle('/attendance')}>
          <i className="fas fa-calendar-alt me-2"></i> Attendance
        </Link>

        {/* Reimbursement */}
        <div className="list-group-item list-group-item-action" onClick={() => toggleCollapse('reimbursement')}>
          <i className="fas fa-receipt me-2"></i> Reimbursement
        </div>
        {open.reimbursement && (
          <div className="ps-4">
            <Link to="/reimbursement-history" onClick={() => handleLinkClick('/reimbursement-history')} className="list-group-item" style={linkStyle('/reimbursement-history')}>Reimbursement History</Link>
            <Link to="/pending-reimbursement" onClick={() => handleLinkClick('/pending-reimbursement')} className="list-group-item" style={linkStyle('/pending-reimbursement')}>Pending Reimbursement</Link>
            <Link to="/reimbursement-request" onClick={() => handleLinkClick('/reimbursement-request')} className="list-group-item" style={linkStyle('/reimbursement-request')}>Reimbursement Request</Link>
          </div>
        )}

        {/* Payroll */}
        <div className="list-group-item list-group-item-action" onClick={() => toggleCollapse('payroll')}>
          <i className="fas fa-file-invoice-dollar me-2"></i> Payroll
        </div>
        {open.payroll && (
          <div className="ps-4">
            <Link to="/payroll-history" onClick={() => handleLinkClick('/payroll-history')} className="list-group-item" style={linkStyle('/payroll-history')}>Payroll History</Link>
            <Link to="/create-payroll" onClick={() => handleLinkClick('/create-payroll')} className="list-group-item" style={linkStyle('/create-payroll')}>Create Payroll</Link>
          </div>
        )}

        <Link to="/advance-salary" onClick={() => handleLinkClick('/advance-salary')} className="list-group-item list-group-item-action" style={linkStyle('/advance-salary')}>
          <i className="fas fa-coins me-2"></i> Advance Salary
        </Link>

        <Link to="/settings" onClick={() => handleLinkClick('/settings')} className="list-group-item list-group-item-action" style={linkStyle('/settings')}>
          <i className="fas fa-cogs me-2"></i> Settings
        </Link>
      </div>
    </div>
  );
}
