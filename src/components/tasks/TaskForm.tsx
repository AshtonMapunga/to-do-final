import React, { useState, useEffect } from 'react';
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../../utils/constants';
import { Input } from '../commons/Input';
import { Select } from '../commons/Select';
import { Button } from '../commons/Buttons';
import type { CreateTaskData, Task, TaskPriority, TaskStatus } from '../../types/task';

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (data: CreateTaskData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<CreateTaskData>({
    title: '',
    status: 'Todo',
    assignee: '',
    priority: 'Medium',
    dueDate: '',
    description: '',
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        status: task.status,
        assignee: task.assignee,
        priority: task.priority,
        dueDate: task.dueDate.split('T')[0],
        description: task.description,
      });
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert date to ISO string
    const submitData = {
      ...formData,
      dueDate: new Date(formData.dueDate).toISOString(),
    };
    
    onSubmit(submitData);
  };

  const handleChange = (field: keyof CreateTaskData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const statusOptions = STATUS_OPTIONS.filter(opt => opt.value !== 'All') as {
    value: TaskStatus;
    label: string;
  }[];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        required
      />

      <Select
        label="Status"
        value={formData.status}
        onChange={(e) => handleChange('status', e.target.value as TaskStatus)}
        options={statusOptions}
        required
      />

      <Input
        label="Assignee"
        value={formData.assignee}
        onChange={(e) => handleChange('assignee', e.target.value)}
        required
      />

      <Select
        label="Priority"
        value={formData.priority}
        onChange={(e) => handleChange('priority', e.target.value as TaskPriority)}
        options={PRIORITY_OPTIONS}
        required
      />

      <Input
        label="Due Date"
        type="date"
        value={formData.dueDate}
        onChange={(e) => handleChange('dueDate', e.target.value)}
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          required
        />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
};