import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Header from './components/Header';
import ProjectList from './components/ProjectList';
import KanbanBoard from './components/KanbanBoard';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <Header />
        <div style={styles.main}>
          <ProjectList />
          <KanbanBoard />
        </div>
      </div>
    </Provider>
  );
}

const styles = {
  main: {
    display: 'flex',
    height: 'calc(100vh - 80px)'
  }
};

export default App;