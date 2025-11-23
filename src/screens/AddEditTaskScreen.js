import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { createTaskRequest, updateTaskRequest } from '../actions/taskActions';
import Input from '../components/Input';
import Button from '../components/Button';

const AddEditTaskScreen = ({ route, navigation }) => {
  const dispatch = useDispatch();
  const { creating, updating, error } = useSelector(state => state.tasks);
  
  const { task, mode } = route.params || {};
  const isEdit = mode === 'edit';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEdit && task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
      });
    }
  }, [isEdit, task]);

  useEffect(() => {
    if (error) {
      Alert.alert('Error', error);
    }
  }, [error]);

  useEffect(() => {
    navigation.setOptions({
      title: isEdit ? 'Edit Task' : 'Add New Task',
    });
  }, [isEdit, navigation]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    console.log(task,"task in add");
    
    if (validateForm()) {
      if (isEdit) {
        dispatch(updateTaskRequest(task.id, formData));
      } else {
        dispatch(createTaskRequest(formData));
      }
      
 
      Alert.alert(
        'Success',
        `Task ${isEdit ? 'updated' : 'created'} successfully!`,
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const statusOptions = [
    { label: 'Pending', value: 'pending' },
    { label: 'In Progress', value: 'in_progress' },
    { label: 'Completed', value: 'completed' },
  ];

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Input
          label="Title"
          placeholder="Enter task title"
          value={formData.title}
          onChangeText={(value) => handleInputChange('title', value)}
          error={errors.title}
        />

        <Input
          label="Description"
          placeholder="Enter task description"
          value={formData.description}
          onChangeText={(value) => handleInputChange('description', value)}
          error={errors.description}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <View style={styles.section}>
          <Text style={styles.label}>Status</Text>
          <View style={styles.statusContainer}>
            {statusOptions.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.statusOption,
                  formData.status === option.value && styles.statusOptionSelected,
                ]}
                onPress={() => handleInputChange('status', option.value)}
              >
                <Text
                  style={[
                    styles.statusText,
                    formData.status === option.value && styles.statusTextSelected,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <Button
          title={isEdit ? 'Update Task' : 'Create Task'}
          onPress={handleSubmit}
          loading={isEdit ? updating : creating}
          disabled={isEdit ? updating : creating}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};


import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
  },
  statusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statusOption: {
    flex: 1,
    padding: 12,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  statusOptionSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  statusTextSelected: {
    color: '#fff',
  },
});

export default AddEditTaskScreen;