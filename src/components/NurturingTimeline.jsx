import React, { useState, useEffect } from 'react';
import { Timeline } from 'antd';
import { timelineData } from '../data/TimelineData';
import TimelineHtmlAccordion from './TimelineHtmlAccordion';

const NurturingTimeline = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [htmlContents, setHtmlContents] = useState({});

  useEffect(() => {
    const item = timelineData[openIndex];
    if (item && item.htmlFile && !htmlContents[item.htmlFile]) {
      fetch(item.htmlFile)
        .then((res) => res.text())
        .then((html) => {
          setHtmlContents((prev) => ({ ...prev, [item.htmlFile]: html }));
        });
    }
  }, [openIndex, htmlContents]);

  return (
    <div className="bg-white p-4 shadow rounded-md">
      <h3 className="text-lg font-semibold mb-4 text-center">Jill Jones Nurturing History</h3><br />
      <Timeline>
        {timelineData.map((item, idx) => (
          <Timeline.Item key={idx}>
            <div
              style={item.htmlFile ? { cursor: 'pointer', userSelect: 'none' } : {}}
              onClick={
                item.htmlFile
                  ? () => setOpenIndex(openIndex === idx ? null : idx)
                  : undefined
              }
            >
              <p>
                <strong>{item.date}:</strong> {item.title}
                {item.htmlFile && (
                  <span style={{ marginLeft: 8 }}>
                    {openIndex === idx ? '▲' : '▼'}
                  </span>
                )}
              </p>
              {item.description && <p className='w-1/2'>{item.description}</p>}
              {item.htmlFile && openIndex === idx && (
                <TimelineHtmlAccordion
                  html={htmlContents[item.htmlFile]}
                  loading={!htmlContents[item.htmlFile]}
                />
              )}
            </div>
          </Timeline.Item>
        ))}
      </Timeline>
    </div>
  );
};

export default NurturingTimeline;
