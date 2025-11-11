import React from 'react';
import { Button } from '../commons/Buttons';

interface HeaderProps {
  onAddTask: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAddTask }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mini Workboard</h1>
            <p className="text-sm text-gray-600">Manage your tasks efficiently</p>
          </div>
          <Button onClick={onAddTask}>
            + Add New Task
          </Button>
        </div>
      </div>
    </header>
  );
};