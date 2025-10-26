import React from 'react';
import { useSelector, useDispatch } from 'react-redux';

const Header = () => {
  const dispatch = useDispatch();
  const currentProject = useSelector(state => state.projects.currentProject);

  return (
    <header style={styles.header}>
      <h1 style={styles.title}>CollabBoard</h1>
      {currentProject && (
        <div style={styles.projectInfo}>
          <h2>{currentProject.name}</h2>
          <p>{currentProject.description}</p>
        </div>
      )}
    </header>
  );
};

const styles = {
  header: {
    background: '#2c3e50',
    color: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    margin: 0,
    fontSize: '1.5rem'
  },
  projectInfo: {
    textAlign: 'right'
  }
};

export default Header;