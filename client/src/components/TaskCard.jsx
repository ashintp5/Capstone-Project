import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addComment } from '../store/tasksSlice';

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);

  const handleAddComment = () => {
    if (comment.trim()) {
      dispatch(addComment({
        taskId: task.id,
        comment: {
          user: 'Current User',
          text: comment,
          createdAt: new Date()
        }
      }));
      setComment('');
    }
  };

  return (
    <div 
      style={styles.card}
      draggable
      onDragStart={(e) => e.dataTransfer.setData('taskId', task.id)}
    >
      <h4 style={styles.title}>{task.title}</h4>
      <p style={styles.description}>{task.description}</p>
      <div style={styles.meta}>
        <span style={styles.assignedTo}>👤 {task.assignedTo}</span>
        <button 
          style={styles.commentButton}
          onClick={() => setShowComments(!showComments)}
        >
          💬 {task.comments ? task.comments.length : 0}
        </button>
      </div>

      {showComments && (
        <div style={styles.commentsSection}>
          <div style={styles.commentsList}>
            {task.comments?.map((comment, index) => (
              <div key={index} style={styles.comment}>
                <strong>{comment.user}:</strong> {comment.text}
              </div>
            ))}
          </div>
          <div style={styles.commentInput}>
            <input
              type="text"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment..."
              style={styles.input}
            />
            <button onClick={handleAddComment} style={styles.addCommentBtn}>
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  card: {
    background: 'white',
    padding: '1rem',
    borderRadius: '6px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    cursor: 'move'
  },
  title: {
    margin: '0 0 0.5rem 0',
    color: '#2c3e50'
  },
  description: {
    margin: '0 0 0.5rem 0',
    color: '#7f8c8d',
    fontSize: '0.9rem'
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  assignedTo: {
    fontSize: '0.8rem',
    color: '#3498db'
  },
  commentButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.8rem'
  },
  commentsSection: {
    marginTop: '0.5rem',
    borderTop: '1px solid #ecf0f1',
    paddingTop: '0.5rem'
  },
  commentsList: {
    marginBottom: '0.5rem',
    maxHeight: '100px',
    overflowY: 'auto'
  },
  comment: {
    fontSize: '0.8rem',
    padding: '0.25rem 0',
    borderBottom: '1px solid #f8f9fa'
  },
  commentInput: {
    display: 'flex',
    gap: '0.5rem'
  },
  input: {
    flex: 1,
    padding: '0.25rem',
    border: '1px solid #bdc3c7',
    borderRadius: '4px'
  },
  addCommentBtn: {
    background: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default TaskCard;