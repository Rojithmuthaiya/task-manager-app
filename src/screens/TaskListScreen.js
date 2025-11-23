import React, { useEffect, useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasksRequest, deleteTaskRequest } from '../actions/taskActions';
import TaskCard from '../components/TaskCard';
import Button from '../components/Button';

const TaskListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { tasks, loading, error, deleting } = useSelector(state => state.tasks);
  const { user } = useSelector(state => state.auth);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Memoized tasks data
  const memoizedTasks = useMemo(() => tasks, [tasks]);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
    }
  }, [error]);

  const handleDeleteTask = useCallback((taskId) => {
    dispatch(deleteTaskRequest(taskId));
  }, [dispatch]);

  const loadTasks = useCallback(async () => {
    if (isRefreshing) return;
    
    setIsRefreshing(true);
    try {
      await dispatch(fetchTasksRequest());
    } finally {
      setIsRefreshing(false);
    }
  }, [dispatch, isRefreshing]);

  const handleTaskPress = useCallback((task) => {
    navigation.navigate('AddEditTask', { task, mode: 'edit' });
  }, [navigation]);

  const handleEditTask = useCallback((task) => {
    navigation.navigate('AddEditTask', { task, mode: 'edit' });
  }, [navigation]);

  const handleAddTask = useCallback(() => {
    navigation.navigate('AddEditTask', { mode: 'add' });
  }, [navigation]);

  // Memoized renderItem function
  const renderTaskItem = useCallback(({ item, index }) => (
    <TaskCard
      task={item}
      onPress={() => handleTaskPress(item)}
      onEdit={() => handleEditTask(item)}
      onDelete={handleDeleteTask}
    />
  ), [handleTaskPress, handleEditTask, handleDeleteTask]);

  // Memoized keyExtractor
  const keyExtractor = useCallback((item) => item?.id?.toString(), []);

  // Memoized getItemLayout for fixed-height items
  const getItemLayout = useCallback((data, index) => ({
    length: 100, // Match your TaskCard height + margin
    offset: 100 * index,
    index,
  }), []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Hello, {user?.name || 'User'}!
        </Text>
        <Text style={styles.subtitle}>
          You have {memoizedTasks?.length} tasks
          {deleting && ' (Deleting...)'}
        </Text>
      </View>

      <FlatList
        data={memoizedTasks}
        renderItem={renderTaskItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing || loading}
            onRefresh={loadTasks}
            colors={['#007AFF']}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>
              {loading ? 'Loading tasks...' : 'No tasks found'}
            </Text>
          </View>
        }
        // Performance optimizations
        initialNumToRender={15}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        windowSize={11} // Reduced window size for better performance
        removeClippedSubviews={Platform.OS === 'android'} // Android only
        getItemLayout={getItemLayout}
        // Virtualization props
        showsVerticalScrollIndicator={false}
        decelerationRate="fast"
        // Infinite scrolling (if you implement pagination)
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && memoizedTasks.length > 0 ? (
            <ActivityIndicator size="small" color="#007AFF" />
          ) : null
        }
      />

      <View style={styles.fabContainer}>
        <Button
          title="Add New Task"
          onPress={handleAddTask}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    flexGrow: 1,
    backgroundColor: "white"
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  fabContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
});

export default TaskListScreen;