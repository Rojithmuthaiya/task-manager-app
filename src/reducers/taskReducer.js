import {
  FETCH_TASKS_REQUEST,
  FETCH_TASKS_SUCCESS,
  FETCH_TASKS_FAILURE,
  CREATE_TASK_REQUEST,
  CREATE_TASK_SUCCESS,
  CREATE_TASK_FAILURE,
  UPDATE_TASK_REQUEST,
  UPDATE_TASK_SUCCESS,
  UPDATE_TASK_FAILURE,
  DELETE_TASK_REQUEST,
  DELETE_TASK_SUCCESS,
  DELETE_TASK_FAILURE,
} from '../actions/taskActions';

const initialState = {
  tasks: [],
  loading: false,
  error: null,
  creating: false,
  updating: false,
  deleting: false,
};

const taskReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_TASKS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_TASKS_SUCCESS:
      return {
        ...state,
        loading: false,
        tasks: action.payload,
        error: null,
      };
    case FETCH_TASKS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        tasks: [],
      };
    case CREATE_TASK_REQUEST:
      return {
        ...state,
        creating: true,
        error: null,
      };
    case CREATE_TASK_SUCCESS:
      return {
        ...state,
        creating: false,
        error: null,
      };
    case CREATE_TASK_FAILURE:
      return {
        ...state,
        creating: false,
        error: action.payload,
      };
    case UPDATE_TASK_REQUEST:
      return {
        ...state,
        updating: true,
        error: null,
      };
    case UPDATE_TASK_SUCCESS:
      return {
        ...state,
        updating: false,
        error: null,
      };
    case UPDATE_TASK_FAILURE:
      return {
        ...state,
        updating: false,
        error: action.payload,
      };
      case DELETE_TASK_REQUEST:
      return {
        ...state,
        deleting: true,
        error: null,
      };
    case DELETE_TASK_SUCCESS:
      return {
        ...state,
        deleting: false,
        error: null,
      };
    case DELETE_TASK_FAILURE:
      return {
        ...state,
        deleting: false,
        error: action.payload,
      };
    default:
      return state;
  }
};

export default taskReducer;