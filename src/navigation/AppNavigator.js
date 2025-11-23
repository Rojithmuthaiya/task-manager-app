import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector, useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginSuccess } from '../actions/authActions';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TaskListScreen from '../screens/TaskListScreen';
import AddEditTaskScreen from '../screens/AddEditTaskScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(state => state.auth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        dispatch(loginSuccess(token, { name: 'User' })); 
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ headerShown: false }}
            />
            </>
        ) : (
          <>
            <Stack.Screen
              name="TaskList"
              component={TaskListScreen}
              options={{
                title: 'My Tasks',
                headerRight: () => (
                  <TouchableOpacity
                    onPress={() => {
                      AsyncStorage.removeItem('userToken');
                      dispatch({ type: 'LOGOUT' });
                    }}
                    style={{ padding: 10,marginHorizontal:10, backgroundColor:"#BFD8FF",borderRadius:10 }}
                  >
                    <Text>Logout</Text>
                  </TouchableOpacity>
                ),
              }}
            />
            <Stack.Screen
              name="AddEditTask"
              component={AddEditTaskScreen}
              options={({ route }) => ({
                title: route.params?.mode === 'edit' ? 'Edit Task' : 'Add New Task',
              })}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};


import { Text, TouchableOpacity } from 'react-native';

export default AppNavigator;