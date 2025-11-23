import { call, put, takeEvery } from 'redux-saga/effects';
import { LOGIN_REQUEST, REGISTER_REQUEST } from '../actions/authActions';
import { loginSuccess, loginFailure,  registerSuccess, registerFailure  } from '../actions/authActions';
import { authService } from '../services/authService';
import AsyncStorage from '@react-native-async-storage/async-storage';

function* loginSaga(action) {
  try {
    const { email, password } = action.payload;
    const response = yield call(authService.login, email, password);
     console.log("LOGIN_REQUEST",response);
    if (response.status == "success") {
      
      yield call(AsyncStorage.setItem, 'userToken', response.token);
      
      yield put(loginSuccess(response.token, response.user));
    } else {
      yield put(loginFailure(response.message));
    }
  } catch (error) {    
    console.log("login fail");
    
    yield put(loginFailure(error.response.data.message || 'Login failed'));
  }
}

function* registerSaga(action) {
  try {
    const userData = action.payload;
    const response = yield call(authService.register, userData);
    
    if (response.status == "success") {
      yield call(AsyncStorage.setItem, 'userToken', response.token);
      yield put(registerSuccess(response.token, response.user));
    } else {
      yield put(registerFailure(response.message));
    }
  } catch (error) {
    console.log(error?.response?.data?.message,'error');
    
    yield put(registerFailure(error?.response?.data?.message || 'Registration failed'));
  }
}

export function* watchAuth() {
  yield takeEvery(LOGIN_REQUEST, loginSaga);
   yield takeEvery(REGISTER_REQUEST, registerSaga);
}