import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onDismiss }) => {
  useEffect(() => {
    const t = setTimeout(onDismiss, 3500);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const icons = { success: '✅', error: '❌', info: 'ℹ️' };

  return (
    <div className={`toast toast--${type}`} onClick={onDismiss}>
      <span className="toast__icon">{icons[type]}</span>
      <span className="toast__message">{message}</span>
    </div>
  );
};

export default Toast;
