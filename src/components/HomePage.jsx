import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(to right, #dbeafe, #f8f9fa)"
            }}
        >

            <div
                className="card text-center border-0 p-5"
                style={{
                    width: "700px",
                    borderRadius: "20px",
                    boxShadow: "0px 10px 25px rgba(0,0,0,0.2)"
                }}
            >

                <h1 className="text-primary fw-bold">
                    Hackathon Team Management Portal
                </h1>

                <p className="text-secondary mt-3 fs-5">
                    Welcome to the Hackathon Team Management Portal.
                    Register your team and view all registered teams
                    along with their allotted table/station numbers.
                </p>

                <div className="mt-4">

                    <Link to="/add" className="btn btn-success btn-lg me-3">
                        Register Team
                    </Link>

                    <Link to="/view" className="btn btn-primary btn-lg">
                        View Teams
                    </Link>

                </div>

            </div>

        </div>
    )
}

export default HomePage