import { createSlice } from '@reduxjs/toolkit';

const projectsSlice = createSlice({
  name: 'projects',
  initialState: {
    items: [
      { id: '1', name: 'Website Redesign', description: 'Redesign company website', members: ['Alice', 'Bob'] },
      { id: '2', name: 'Mobile App', description: 'New mobile application', members: ['Charlie', 'David'] }
    ],
    currentProject: null
  },
  reducers: {
    setCurrentProject: (state, action) => {
      state.currentProject = action.payload;
    },
    addProject: (state, action) => {
      state.items.push(action.payload);
    }
  }
});

export const { setCurrentProject, addProject } = projectsSlice.actions;
export default projectsSlice.reducer;