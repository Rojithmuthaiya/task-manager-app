import { all } from 'redux-saga/effects';
import { watchAuth } from './authSaga';
import { watchTasks } from './taskSaga';

export default function* rootSaga() {
  yield all([
    watchAuth(),
    watchTasks(),
  ]);
}