import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const TaskCard = ({ task, onPress, onEdit, onDelete }) => {
  const getStatusStyles = (status) => {
    switch (status) {
      case 'completed':
        return { bg: '#D1FADF', text: '#15803D' };
      case 'in_progress':
        return { bg: '#FDE68A', text: '#B45309' };
      case 'pending':
        return { bg: '#FECACA', text: '#B91C1C' };
      default:
        return { bg: '#E2E8F0', text: '#475569' };
    }
  };

  const { bg, text } = getStatusStyles(task?.status);

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task?.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => onDelete(task.id)
        },
      ]
    );
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.header}>
        <Text style={styles.title}>{task?.title}</Text>
        <View style={[styles.status, { backgroundColor: bg }]}>
          <Text style={[styles.statusText, { color: text }]}>
            {task?.status.replace('_', ' ').toUpperCase()}
          </Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {task?.description}
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.editButton} onPress={onEdit}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:"center",
    marginBottom: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
    marginRight: 12,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 14,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  deleteButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: 'rgba(239,68,68,0.12)',
    borderRadius: 10,
  },
  deleteButtonText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '600',
  },
  editButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor:'#D1E7FF',
    borderRadius: 10,
  },
  editButtonText: {
    color: '#274690',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default TaskCard;
