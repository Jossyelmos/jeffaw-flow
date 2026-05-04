import React, {useReducer} from "react";
import API from "../../Utils/API";
import TrackerContext from "./trackerContext";
import trackerReducer from "./trackerReducer";
import {
    GET_JOBS,
    ADD_JOB,
    DELETE_JOB,
    SET_CURRENT,
    CLEAR_CURRENT,
    FILTER_JOBS,
    CLEAR_FILTER,
    UPDATE_JOB,
    CLEAR_JOBS,
    CONTACT_ERROR,
    JOB_ERROR
} from "../types";

const TrackerState = props => {
    const initialState = {
        jobs: null,
        current: null,
        filtered: null,
        loading: true,
    }

    const [state, dispatch] = useReducer(trackerReducer, initialState);

    // Get Jobs
    const getJobs = async() => {
        try {
            const res = await API.get("/jobs");

            dispatch({
                type: GET_JOBS,
                payload: res.data,
                loading: false
            });
        } catch (err) {
            dispatch({
                type: JOB_ERROR,
                payload: err.response.msg
            })
        }
    };

    return (
        <TrackerContext.Provider
            value={{
                jobs: state.jobs,
                current: state.current,
                filtered: state.filtered,
                loading:state.loading,
                getJobs,
            }}
        >
            {props.children}
        </TrackerContext.Provider>
    )
};

export default TrackerState;