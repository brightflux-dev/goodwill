import React from 'react';
import { Typography } from 'antd';

const { Title, Paragraph } = Typography;

const DailyLife = () => {
  return (
    <section id="daily-life" className="p-8 text-center">
      <Title level={2} className="mb-8">Daily Life & Activities</Title>
      <div className="flex flex-col md:flex-row items-center gap-8 max-w-6xl mx-auto text-left">
        <div className="grid grid-cols-2 gap-4 flex-1">
          <img src="https://via.placeholder.com/200x150" alt="Activity 1" className="rounded-lg" />
          <img src="https://via.placeholder.com/200x150" alt="Activity 2" className="rounded-lg" />
          <img src="https://via.placeholder.com/200x150" alt="Activity 3" className="rounded-lg" />
          <img src="https://via.placeholder.com/200x150" alt="Activity 4" className="rounded-lg" />
        </div>
        <div className="flex-1">
          <Paragraph>
            Life at Goodwill is vibrant and engaging. We offer a wide range of activities designed to promote physical, mental, and social well-being. From daily exercise classes and art therapy to social events and outings, there is always something to look forward to.
          </Paragraph>
          <ul className="list-disc list-inside">
            <li>Social gatherings and events</li>
            <li>Therapeutic recreational activities</li>
            <li>Gentle exercise and yoga sessions</li>
            <li>Cultural and spiritual programs</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default DailyLife;
