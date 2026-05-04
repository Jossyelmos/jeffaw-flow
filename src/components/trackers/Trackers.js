import React, { useContext, useEffect, useState } from "react";
// import axios from "axios";
import API from "../../Utils/API";
import Spinner from "../layouts/Spinner";
import TrackerContext from "../../context/Tracker/trackerContext";
import TrackerTable from "./TrackerTable";
import TrackerItem from "./TrackerItem";
import "./tracker.scss";

const Trackers = () => {
  const trackerContext = useContext(TrackerContext);

  const {jobs, getJobs, loading} = trackerContext;

  useEffect(() => {
    getJobs(jobs);
  }, []);
  console.log(jobs);
  
  return (
    <div>
      <h2>Job Applications</h2>

      {loading ? (
        <Spinner />
      ) : jobs?.length === 0 ? (
        <p>No job found...</p>
      ) : (
          <TrackerItem jobs={jobs} /> 
      )}
    </div>
  );
};

export default Trackers;