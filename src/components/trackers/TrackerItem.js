import React, { useState, useContext, useEffect } from "react";
import TrackerContext from "../../context/Tracker/trackerContext";
import "./tracker.scss";
import { useNavigate } from "react-router-dom";

const TrackerItem = ({ jobs }) => {
  const { updateJobStatus } = useContext(TrackerContext);

  const [openId, setOpenId] = useState(null);
  const navigate = useNavigate();

  const statuses = ["Applied", "Interview", "Rejected", "Offer"];

  const handleSelect = (jobId, status) => {
    updateJobStatus(jobId, status);
    setOpenId(null);
  };

  /* CLOSE DROPDOWN ON OUTSIDE CLICK */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".status-wrapper")) {
        setOpenId(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="tracker-table">

      {/* HEADER */}
      <div className="table-header">
        <span>Company</span>
        <span>Role</span>
        <span>Status</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      {/* ROWS */}
      {jobs?.map((job) => (
        <div
          key={job._id}
          className="table-row clickable"
          onClick={() => navigate(`/jobs/${job._id}`)}
        >

          <span>{job.company}</span>
          <span>{job.jobTitle}</span>

          {/* STATUS */}
          <div
            className="status-wrapper"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={`status ${job.status}`}
              onClick={() =>
                setOpenId(openId === job._id ? null : job._id)
              }
            >
              {job.status || "Applied"}
            </span>

            {openId === job._id && (
              <div className="status-dropdown">
                {statuses.map((status) => (
                  <div
                    key={status}
                    onClick={() => handleSelect(job._id, status)}
                  >
                    {status}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* DATE */}
          <span>
            {job.dateApplied
              ? new Date(job.dateApplied).toLocaleDateString()
              : "N/A"}
          </span>

          {/* ACTIONS */}
          <div
            className="actions"
            onClick={(e) => e.stopPropagation()}
          >
            <button>Edit</button>
            <button className="delete">Delete</button>
          </div>

        </div>
      ))}
    </div>
  );
};

export default TrackerItem;