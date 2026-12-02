import React from 'react';

function ProgressBar({ subject, color, percent }) {
  return (
    <div className="mb-3">
      <h5>{subject}</h5>
      <div
        className="progress"
        role="progressbar"
        aria-label="Basic example"
        aria-valuenow={percent}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div
          className="progress-bar progress-bar-striped progress-bar-animated"
          style={{
            width: `${percent}%`,
            backgroundColor: color,
          }}
        >
          {percent}%
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;