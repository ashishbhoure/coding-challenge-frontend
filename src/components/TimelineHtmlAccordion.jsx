import React from 'react';

const TimelineHtmlAccordion = ({ html, loading }) => (
  <div className="pl-4 text-gray-600">
    <div
      className="mt-4 border rounded p-2 bg-gray-50"
      style={{ maxHeight: '300px', overflowY: 'auto' }}
    >
      {loading
        ? <span>Loading details...</span>
        : <div dangerouslySetInnerHTML={{ __html: html }} />
      }
    </div>
  </div>
);

export default TimelineHtmlAccordion;