import React from "react";
import { Link } from "react-router-dom";
import { Avatar_09, Avatar_11 } from "../../../../Routes/ImagePath";
import LeaderModelPopup from "../../../../components/modelpopup/LeaderModelPopup";
const ProjectViewDetails = () => {
  const projectData = {
    projectDetails: {
      cost: "12000",
      area: "100 acre",
      owner: "Barry Cuda",
      created: "25 Feb, 2019",
      deadline: "12 Jun, 2019",
      priority: "Highest",
      status: "Working",
      progress: "40%",
    },
    assignedLeader: [
      { name: "Wilmer Deluna", role: "Team Leader" },
      { name: "Lesley Grauer", role: "Team Leader" },
    ],
    assignedUsers: [
      { name: "John Doe", role: "Web Designer" },
      { name: "Richard Miles", role: "Web Developer" },
    ],
  };
  return (
    <>
      <div className="col-lg-4 col-xl-3">
        <div className="card shadow-sm rounded-3 border-0" style={{ transition: '0.3s', marginBottom: '20px' }}>
          <div className="card-body">
            <h6 className="card-title m-b-15 fw-semibold text-primary">Project details</h6>
            <table className="table table-striped table-borderless">
              <tbody>
                <tr>
                  <td>Cost:</td>
                  <td className="text-end text-dark fw-bold">₹{projectData.projectDetails.cost}</td>
                </tr>
                <tr>
                  <td>Area:</td>
                  <td className="text-end">{projectData.projectDetails.area}</td>
                </tr>
                <tr>
                  <td>Created:</td>
                  <td className="text-end">{projectData.projectDetails.created}</td>
                </tr>
                <tr>
                  <td>Deadline:</td>
                  <td className="text-end text-danger fw-semibold">{projectData.projectDetails.deadline}</td>
                </tr>
                <tr>
                  <td>Priority:</td>
                  <td className="text-end">
                    <div className="badge bg-warning text-white px-3 py-1">High</div>
                  </td>
                </tr>
                <tr>
                  <td>Owner:</td>
                  <td className="text-end">
                    <Link to="/app/profile/employee-profile" className="text-decoration-none text-info fw-medium">
                      {projectData.projectDetails.owner}
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td>Status:</td>
                  <td className="text-end">
                    <span className="badge bg-success text-white">{projectData.projectDetails.status}</span>
                  </td>
                </tr>
              </tbody>
            </table>

            <p className="m-b-5 mt-4">
              <span className="text-muted">Progress</span>
              <span className="text-success float-end fw-semibold">{projectData.projectDetails.progress}</span>
            </p>
            <div className="progress" style={{ height: '8px', borderRadius: '5px' }}>
              <div
                className="progress-bar bg-success"
                role="progressbar"
                data-bs-toggle="tooltip"
                title={projectData.projectDetails.progress}
                style={{ width: projectData.projectDetails.progress }}
              />
            </div>
          </div>
        </div>

        {/* Assigned Leader */}
        <div className="card project-user shadow-sm rounded-3 border-0" style={{ marginBottom: '20px' }}>
          <div className="card-body">
            <h6 className="card-title m-b-20 fw-semibold text-primary">Assigned Leader</h6>
            <ul className="list-unstyled">
              {projectData.assignedLeader.map((leader, index) => (
                <li key={index} className="mb-3">
                  <Link to="/employee-profile" className="text-decoration-none">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <span className="avatar rounded-circle">
                          <img alt="" src={Avatar_09} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }} />
                        </span>
                      </div>
                      <div>
                        <div className="fw-semibold text-dark">{leader.name}</div>
                        <div className="small text-muted">{leader.role}</div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Assigned Users */}
        <div className="card project-user shadow-sm rounded-3 border-0">
          <div className="card-body">
            <h6 className="card-title m-b-20 fw-semibold text-primary">Assigned users</h6>
            <ul className="list-unstyled">
              {projectData.assignedUsers.map((user, index) => (
                <li key={index} className="mb-3">
                  <Link to="/app/profile/employee-profile" className="text-decoration-none">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <span className="avatar rounded-circle">
                          <img alt="" src={Avatar_11} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }} />
                        </span>
                      </div>
                      <div>
                        <div className="fw-semibold text-dark">{user.name}</div>
                        <div className="small text-muted">{user.role}</div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <LeaderModelPopup />
      </div>
    </>
  );
};

export default ProjectViewDetails;
