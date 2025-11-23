import React from 'react';
import clsx from 'clsx';

const StatusBadge = ({ status }) => {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800', // Changed to green for accepted
    processing: 'bg-purple-100 text-purple-800',
    shipped: 'bg-teal-100 text-teal-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  const displayStatus = {
    confirmed: 'Accepted',
    cancelled: 'Rejected',
  };

  return (
    <span className={clsx(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
      styles[status.toLowerCase()] || 'bg-gray-100 text-gray-800'
    )}>
      {displayStatus[status.toLowerCase()] || status}
    </span>
  );
};

export default StatusBadge;
