import { call, put, takeEvery } from 'redux-saga/effects';
import {
  FETCH_TASKS_REQUEST,
  CREATE_TASK_REQUEST,
  UPDATE_TASK_REQUEST,
  DELETE_TASK_REQUEST,
} from '../actions/taskActions';
import {
  fetchTasksSuccess,
  fetchTasksFailure,
  createTaskSuccess,
  createTaskFailure,
  updateTaskSuccess,
  updateTaskFailure,
  deleteTaskSuccess,
  deleteTaskFailure,
} from '../actions/taskActions';
import { taskService } from '../services/taskService';

function* fetchTasksSaga() {
  try {
    const response = yield call(taskService.fetchTasks);
    yield put(fetchTasksSuccess(response.data));
  } catch (error) {
    console.log(error.response,"taskerror");
    
    yield put(fetchTasksFailure(error.message));
  }
}

function* createTaskSaga(action) {
  try {
    const response = yield call(taskService.createTask, action.payload);    
    if (response) {
      yield put(createTaskSuccess()); 
      yield put({ type: FETCH_TASKS_REQUEST });
      
    } else {      
      yield put(createTaskFailure(response.message || 'Failed to create task'));
    }
  } catch (error) {
    yield put(createTaskFailure(
      error.response?.message || error.message || 'Failed to create task'
    ));
  }
}

function* updateTaskSaga(action) {
  try {
    const { taskId, taskData } = action.payload;
    const response = yield call(taskService.updateTask, taskId, taskData);
    yield put(updateTaskSuccess());
    yield put({ type: FETCH_TASKS_REQUEST });
  } catch (error) {
    yield put(updateTaskFailure(error.message));
  }
}

function* deleteTaskSaga(action) {
  try {
    const taskId = action.payload;
    yield call(taskService.deleteTask, taskId);
    yield put(deleteTaskSuccess());
    yield put({ type: FETCH_TASKS_REQUEST });
  } catch (error) {
    yield put(deleteTaskFailure(error.message));
  }
}

export function* watchTasks() {
  yield takeEvery(FETCH_TASKS_REQUEST, fetchTasksSaga);
  yield takeEvery(CREATE_TASK_REQUEST, createTaskSaga);
  yield takeEvery(UPDATE_TASK_REQUEST, updateTaskSaga);
  yield takeEvery(DELETE_TASK_REQUEST, deleteTaskSaga);
}