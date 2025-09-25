 import React, { useEffect, useState } from 'react';
import Adminsidenav from '../components/Adminsidenav';
import img from "../images/b-5.jpg";
import 'bootstrap/dist/css/bootstrap.min.css'; 
import Adminnav from "../components/Adminnav";
import { useNavigate } from 'react-router-dom';

function Admindash() {
    const [counts, setCounts] = useState({ pendingCount: 0, processingCount: 0, completedCount: 0 });
    const navigate = useNavigate();

    const token = localStorage.getItem('useradmin');

    // Validate token
    const validate = () => {
        if (!token) {
            navigate('/adminlogin');
        }
    };

    // Fetch counts from backend
    const fetchCounts = async () => {
        try {
            const res = await fetch("http://localhost:5000/admin/getquerycounts", {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (!res.ok) {
                throw new Error(`HTTP error! status: ${res.status}`);
            }
            const data = await res.json();
            setCounts(data);
        } catch (error) {
            console.error("Error fetching counts:", error);
            // No alert, just console error
        }
    };

    useEffect(() => {
        validate();
        fetchCounts();
    }, []);

    return (
        <div className="w-100" style={{ height: '100vh', overflowX: "hidden" }}>
            <div className="row" style={{ height: "10%", backgroundColor: "#343a40", position: 'relative' }}>
                <div className="col-12 text-light py-2" style={{marginLeft:'2rem'}}>
                    <div className="d-lg-block d-none mt-3"><Adminnav/></div>
                </div>
            </div>

            <div className="row" style={{ height: "90%" }}>
                <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%", overflow: "hidden" }}>
                    <Adminsidenav usercount={counts.pendingCount + counts.processingCount + counts.completedCount} />
                </div>

                <div className="col-12 col-md-10 p-0" style={{
                    backgroundImage: `url(${img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "repeat",
                    height: "100%",
                }}>
                    <div className="container mt-5">
                        <h3 className="text-white mb-4">Admin Dashboard</h3>
                        <div className="row">
                            <div className="col-md-4 col-11 m-auto mb-3">
                                <div className="card text-center">
                                    <div className="card-body">
                                        <h5 className="card-title">Pending Queries</h5>
                                        <p className="card-text">{counts.pendingCount}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 col-11 m-auto mb-3">
                                <div className="card text-center">
                                    <div className="card-body">
                                        <h5 className="card-title">Processing Queries</h5>
                                        <p className="card-text">{counts.processingCount}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 col-11 m-auto mb-3">
                                <div className="card text-center">
                                    <div className="card-body">
                                        <h5 className="card-title">Completed Queries</h5>
                                        <p className="card-text">{counts.completedCount}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Admindash;
