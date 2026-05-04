// TrackerTable.js
import React from "react";
import TrackerItem from "./TrackerItem";

const TrackerTable = ({ jobs }) => {
  return (
    <div className="tracker-table">
      <div className="table-header">
        <span>Company</span>
        <span>Role</span>
        <span>Status</span>
        <span>Date</span>
        <span>Actions</span>
      </div>

      {jobs.map((job) => (
        <TrackerItem key={job._id} job={job} />
      ))}
    </div>
  );
};

export default TrackerTable;