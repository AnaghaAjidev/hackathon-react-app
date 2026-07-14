import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ViewTeam = () => {

    const [teamData, changeTeamData] = useState([])

    const fetchData = () => {

        axios.post("http://localhost:3000/view_team", {})
            .then((response) => {
                changeTeamData(response.data)
            })
            .catch((error) => {
                console.log(error)
                alert("Failed to Fetch Data")
            })

    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div
            className="py-5"
            style={{
                background: "linear-gradient(to right,#dbeafe,#f8f9fa)",
                minHeight: "100vh"
            }}
        >

            <div className="container">

                <div
                    className="card border-0"
                    style={{
                        borderRadius: "18px",
                        boxShadow: "0px 10px 30px rgba(0,0,0,0.25)"
                    }}
                >

                    <div
                        className="card-header text-center text-white"
                        style={{
                            background: "#0d6efd",
                            borderTopLeftRadius: "18px",
                            borderTopRightRadius: "18px"
                        }}
                    >
                        <h2 className="fw-bold mb-0">
                            Registered Hackathon Teams
                        </h2>
                    </div>

                    <div className="card-body">

                        <div className="table-responsive">

                            <table className="table table-bordered table-hover table-striped align-middle">

                                <thead className="table-primary text-center">

                                    <tr>
                                        <th>Team ID</th>
                                        <th>Team Name</th>
                                        <th>Leader Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>College</th>
                                        <th>Members</th>
                                        <th>Project</th>
                                        <th>Track</th>
                                        <th>Technology</th>
                                        <th>Mentor</th>
                                        <th>Registration Date</th>
                                        <th>Table / Station</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {
                                        teamData.map((value, index) => {
                                            return (
                                                <tr key={index}>

                                                    <td>{value.team_id}</td>
                                                    <td>{value.team_name}</td>
                                                    <td>{value.leader_name}</td>
                                                    <td>{value.leader_email}</td>
                                                    <td>{value.leader_phone}</td>
                                                    <td>{value.college_name}</td>
                                                    <td>{value.no_of_members}</td>
                                                    <td>{value.project_title}</td>
                                                    <td>{value.problem_track}</td>
                                                    <td>{value.tech_stack}</td>
                                                    <td>{value.mentor_name}</td>
                                                    <td>{value.reg_date}</td>
                                                    <td>{value.tableStation_no}</td>

                                                </tr>
                                            )
                                        })
                                    }

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default ViewTeam