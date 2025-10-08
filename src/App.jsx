import { useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import { useFeedback } from './hooks/useFeedback';
import './index.css';

function App() {
  const { toasts, addToast, removeToast } = useFeedback();

  return (
    <div className="container">
      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <span className="toast-icon">
              {toast.type === 'success' ? '✅' : '❌'}
            </span>
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '1.2rem',
                cursor: 'pointer',
                marginLeft: 'auto'
              }}
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <header className="header">
        <h1>💬 Feedback & Rating</h1>
        <p>We value your opinion! Share your experience and help us improve.</p>
      </header>
      
      <FeedbackForm onToast={addToast} />
    </div>
  );
}

export default App;