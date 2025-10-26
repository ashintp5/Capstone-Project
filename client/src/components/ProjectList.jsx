import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentProject } from '../store/projectsSlice';

const ProjectList = () => {
  const dispatch = useDispatch();
  const projects = useSelector(state => state.projects.items);

  return (
    <div style={styles.container}>
      <h2>Projects</h2>
      <div style={styles.projects}>
        {projects.map(project => (
          <div 
            key={project.id} 
            style={styles.projectCard}
            onClick={() => dispatch(setCurrentProject(project))}
          >
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div style={styles.members}>
              Members: {project.members.join(', ')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '1rem',
    background: '#ecf0f1',
    minHeight: '100vh'
  },
  projects: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  projectCard: {
    background: 'white',
    padding: '1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  members: {
    fontSize: '0.9rem',
    color: '#7f8c8d',
    marginTop: '0.5rem'
  }
};

export default ProjectList;