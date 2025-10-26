import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateTaskStatus, addTask } from '../store/tasksSlice';
import TaskCard from './TaskCard';
import TaskModal from './TaskModal';

const KanbanBoard = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks.items);
  const currentProject = useSelector(state => state.projects.currentProject);
  const [showModal, setShowModal] = useState(false);

  if (!currentProject) {
    return <div style={styles.noProject}>Select a project to view tasks</div>;
  }

  const projectTasks = tasks.filter(task => task.projectId === currentProject.id);

  const columns = [
    { id: 'todo', title: 'To Do', tasks: projectTasks.filter(task => task.status === 'todo') },
    { id: 'in-progress', title: 'In Progress', tasks: projectTasks.filter(task => task.status === 'in-progress') },
    { id: 'done', title: 'Done', tasks: projectTasks.filter(task => task.status === 'done') }
  ];

  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e, status) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      dispatch(updateTaskStatus({ taskId, status }));
    }
  };

  const handleAddTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      projectId: currentProject.id
    };
    dispatch(addTask(newTask));
    setShowModal(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2>{currentProject.name} - Task Board</h2>
        <button 
          style={styles.addButton}
          onClick={() => setShowModal(true)}
        >
          + Add Task
        </button>
      </div>

      <div style={styles.board}>
        {columns.map(column => (
          <div 
            key={column.id}
            style={styles.column}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <h3 style={styles.columnTitle}>
              {column.title} ({column.tasks.length})
            </h3>
            <div style={styles.tasks}>
              {column.tasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <TaskModal 
          onClose={() => setShowModal(false)}
          onSave={handleAddTask}
        />
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '2rem',
    flex: 1
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  addButton: {
    background: '#3498db',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1rem',
    height: 'calc(100vh - 200px)'
  },
  column: {
    background: '#ecf0f1',
    padding: '1rem',
    borderRadius: '8px',
    minHeight: '400px'
  },
  columnTitle: {
    textAlign: 'center',
    marginBottom: '1rem',
    color: '#2c3e50'
  },
  tasks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  noProject: {
    padding: '2rem',
    textAlign: 'center',
    fontSize: '1.2rem',
    color: '#7f8c8d'
  }
};

export default KanbanBoard;