import React, { useState } from 'react'
import axios from 'axios'
import NavBar from './NavBar'

const AddTeam = () => {

    const [input, changeInput] = useState({
        team_id: "",
        team_name: "",
        leader_name: "",
        leader_email: "",
        leader_phone: "",
        college_name: "",
        no_of_members: "",
        project_title: "",
        problem_track: "",
        tech_stack: "",
        mentor_name: "",
        reg_date: "",
        tableStation_no: ""
    })

    const inputHandler = (event) => {
        changeInput({ ...input, [event.target.name]: event.target.value })
    }

    const readValue = () => {

        console.log(input)

        axios.post("http://localhost:3000/add_team", input)
            .then((response) => {

                alert(response.data.status)

                changeInput({
                    team_id: "",
                    team_name: "",
                    leader_name: "",
                    leader_email: "",
                    leader_phone: "",
                    college_name: "",
                    no_of_members: "",
                    project_title: "",
                    problem_track: "",
                    tech_stack: "",
                    mentor_name: "",
                    reg_date: "",
                    tableStation_no: ""
                })

            })
            .catch((error) => {
                console.log(error)
                alert("Failed to Register Team")
            })

    }

    return (
        <div
            className="py-5"
            style={{
                background: "linear-gradient(to right,#dbeafe,#f8f9fa)"
            }}
        >

            <div className="container">

                <div className="row justify-content-center">

                    <div className="col-lg-9">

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
                                    Hackathon Team Registration
                                </h2>
                            </div>

                            <div className="card-body p-4">

                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <label className="fw-bold">Team ID</label>
                                        <input type="text" className="form-control"
                                            name="team_id"
                                            value={input.team_id}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Team Name</label>
                                        <input type="text" className="form-control"
                                            name="team_name"
                                            value={input.team_name}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Leader Name</label>
                                        <input type="text" className="form-control"
                                            name="leader_name"
                                            value={input.leader_name}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Leader Email</label>
                                        <input type="email" className="form-control"
                                            name="leader_email"
                                            value={input.leader_email}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Leader Phone</label>
                                        <input type="text" className="form-control"
                                            name="leader_phone"
                                            value={input.leader_phone}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">College Name</label>
                                        <input type="text" className="form-control"
                                            name="college_name"
                                            value={input.college_name}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Number of Members</label>
                                        <input type="number" className="form-control"
                                            name="no_of_members"
                                            value={input.no_of_members}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Project Title</label>
                                        <input type="text" className="form-control"
                                            name="project_title"
                                            value={input.project_title}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Problem Statement Track</label>
                                        <select className="form-select"
                                            name="problem_track"
                                            value={input.problem_track}
                                            onChange={inputHandler}>

                                            <option value="">Select Track</option>
                                            <option value="Healthcare">Healthcare</option>
                                            <option value="Education">Education</option>
                                            <option value="Agriculture">Agriculture</option>
                                            <option value="Environment">Environment</option>
                                            <option value="Smart City">Smart City</option>

                                        </select>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Technology Stack</label>
                                        <select className="form-select"
                                            name="tech_stack"
                                            value={input.tech_stack}
                                            onChange={inputHandler}>

                                            <option value="">Select Technology</option>
                                            <option value="MERN Stack">MERN Stack</option>
                                            <option value="MEAN Stack">MEAN Stack</option>
                                            <option value="Python Django">Python Django</option>
                                            <option value="Flutter">Flutter</option>
                                            <option value="Java Spring Boot">Java Spring Boot</option>

                                        </select>
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Mentor Name</label>
                                        <input type="text" className="form-control"
                                            name="mentor_name"
                                            value={input.mentor_name}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="fw-bold">Registration Date</label>
                                        <input type="date" className="form-control"
                                            name="reg_date"
                                            value={input.reg_date}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-md-12">
                                        <label className="fw-bold">Table / Station Number</label>
                                        <input type="text" className="form-control"
                                            name="tableStation_no"
                                            value={input.tableStation_no}
                                            onChange={inputHandler} />
                                    </div>

                                    <div className="col-12 text-center mt-4">

                                        <button
                                            className="btn btn-success px-5 py-2 fw-bold"
                                            style={{
                                                borderRadius: "30px",
                                                boxShadow: "0px 5px 15px rgba(25,135,84,0.4)"
                                            }}
                                            onClick={readValue}
                                        >
                                            Register Team
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default AddTeam