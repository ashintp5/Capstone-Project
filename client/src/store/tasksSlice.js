import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [
      { id: '1', title: 'Design Homepage', description: 'Create new homepage design', status: 'todo', projectId: '1', assignedTo: 'Alice' },
      { id: '2', title: 'API Integration', description: 'Integrate with backend API', status: 'in-progress', projectId: '1', assignedTo: 'Bob' },
      { id: '3', title: 'User Testing', description: 'Conduct user testing sessions', status: 'done', projectId: '1', assignedTo: 'Charlie' }
    ]
  },
  reducers: {
    addTask: (state, action) => {
      state.items.push(action.payload);
    },
    updateTaskStatus: (state, action) => {
      const { taskId, status } = action.payload;
      const task = state.items.find(task => task.id === taskId);
      if (task) {
        task.status = status;
      }
    },
    addComment: (state, action) => {
      const { taskId, comment } = action.payload;
      const task = state.items.find(task => task.id === taskId);
      if (task) {
        if (!task.comments) task.comments = [];
        task.comments.push(comment);
      }
    }
  }
});

export const { addTask, updateTaskStatus, addComment } = tasksSlice.actions;
export default tasksSlice.reducer;