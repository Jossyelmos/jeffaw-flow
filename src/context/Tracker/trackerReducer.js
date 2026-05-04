import {
    ADD_JOB,
    DELETE_JOB,
    SET_CURRENT,
    CLEAR_CURRENT,
    FILTER_JOBS,
    CLEAR_FILTER,
    UPDATE_JOB,
    GET_JOBS,
    CLEAR_JOBS,
    CONTACT_ERROR
} from "../types";

export default (state, action) => {
    switch(action.type) {
        case GET_JOBS:
            return {
                ...state,
                jobs: action.payload,
                loading: false
            }
        default:
            return state;
    }

}