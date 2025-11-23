import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  CLEAR_AUTH_ERROR
} from '../actions/authActions';

const initialState = {
  token: null,
  user: null,
  loading: false,
  registerLoading: false,
  loginError: null,
  registerError: null,
  isAuthenticated: false,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return {
        ...state,
        loading: true,
        registerLoading: false,
        loginError: null,
        registerError: null,
      };

    case REGISTER_REQUEST:
      return {
        ...state,
        registerLoading: true,
        loading: false,
        registerError: null,
        loginError: null,
      };

    case LOGIN_SUCCESS:
      return {
        ...state,
        loading: false,
        token: action.payload.token,
        user: action.payload.user,
        isAuthenticated: true,
        loginError: null,
        registerError: null,
      };

    case REGISTER_SUCCESS:
      return {
        ...state,
        registerLoading: false,
        token: action.payload.token,
        user: action.payload.user,
        isAuthenticated: true,
        registerError: null,
        loginError: null,
      };

    case LOGIN_FAILURE:
      return {
        ...state,
        loading: false,
        loginError: action.payload,
        registerError: null,
        token: null,
        user: null,
        isAuthenticated: false,
      };

    case REGISTER_FAILURE:
      return {
        ...state,
        registerLoading: false,
        registerError: action.payload,
        loginError: null,
        token: null,
        user: null,
        isAuthenticated: false,
      };

    case LOGOUT:
      return {
        ...initialState,
      };

    case CLEAR_AUTH_ERROR:
      return {
        ...state,
        loginError: null,
        registerError: null,
      };

    default:
      return state;
  }
};

export default authReducer;