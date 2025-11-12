import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TaskCard } from '../TaskCard';
import type { Task } from '../../../types/task';

// Mock the Button component
jest.mock('../../commons/Buttons', () => ({
  Button: ({ children, onClick, variant, size }: any) => (
    <button 
      data-testid={`button-${variant}-${size}`}
      onClick={onClick}
    >
      {children}
    </button>
  ),
}));

describe('TaskCard', () => {
  const mockTask: Task = {
    _id: '1',
    title: 'Test Task Card',
    status: 'Doing',
    assignee: 'Alice Johnson',
    priority: 'Medium',
    dueDate: '2024-03-15T00:00:00.000Z',
    description: 'This is a test task card description that might be longer than expected',
  };

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  const defaultProps = {
    task: mockTask,
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders task information correctly', () => {
    render(<TaskCard {...defaultProps} />);

    expect(screen.getByText('Test Task Card')).toBeInTheDocument();
    expect(screen.getByText('Doing')).toBeInTheDocument();
    expect(screen.getByText('Alice Johnson')).toBeInTheDocument();
    expect(screen.getByText('Medium')).toBeInTheDocument();
    expect(screen.getByText(/3\/15\/2024/)).toBeInTheDocument(); // Localized date
    expect(screen.getByText(/This is a test task card description/)).toBeInTheDocument();
  });

  it('calls onEdit with task when edit button is clicked', () => {
    render(<TaskCard {...defaultProps} />);

    const editButton = screen.getByTestId('button-secondary-sm');
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockTask);
  });

  it('calls onDelete with task ID when delete button is clicked', () => {
    render(<TaskCard {...defaultProps} />);

    const deleteButton = screen.getByTestId('button-danger-sm');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  it('applies correct status badge colors', () => {
    render(<TaskCard {...defaultProps} />);

    const statusBadge = screen.getByText('Doing');
    expect(statusBadge).toHaveClass('bg-blue-100', 'text-blue-800');
  });

  it('applies correct priority text colors', () => {
    render(<TaskCard {...defaultProps} />);

    const priorityText = screen.getByText('Medium');
    expect(priorityText).toHaveClass('text-yellow-600');
  });

  it('handles different task statuses correctly', () => {
    const todoTask = { ...mockTask, status: 'Todo' as const };
    render(<TaskCard {...defaultProps} task={todoTask} />);

    const statusBadge = screen.getByText('Todo');
    expect(statusBadge).toHaveClass('bg-yellow-100', 'text-yellow-800');
  });

  it('handles different task priorities correctly', () => {
    const highPriorityTask = { ...mockTask, priority: 'High' as const };
    render(<TaskCard {...defaultProps} task={highPriorityTask} />);

    const priorityText = screen.getByText('High');
    expect(priorityText).toHaveClass('text-red-600');
  });

  it('truncates long descriptions with line-clamp', () => {
    render(<TaskCard {...defaultProps} />);

    const description = screen.getByText(/This is a test task card description/);
    expect(description).toHaveClass('line-clamp-2');
  });
});