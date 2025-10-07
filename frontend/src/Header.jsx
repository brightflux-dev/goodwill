import React from 'react';
import { Button, Menu } from 'antd';

const Header = () => {
  const items = [
    { key: 'amenities', label: <a href="#amenities">Amenities</a> },
    { key: 'room-types', label: <a href="#room-types">Room Types</a> },
    { key: 'daily-life', label: <a href="#daily-life">Daily Life</a> },
    { key: 'staff', label: <a href="#staff">Staff</a> },
    { key: 'pricing', label: <a href="#pricing">Pricing</a> },
  ];

  return (
    <header className="flex justify-between items-center p-4 bg-white border-b">
      <div className="flex items-center">
        <img src="https://via.placeholder.com/50" alt="Goodwill Logo" className="mr-2" />
        <span className="font-bold">Goodwill Nursing and Physiotherapy Care</span>
      </div>
      <Menu mode="horizontal" items={items} className="border-b-0" />
      <Button type="primary">Schedule a Tour</Button>
    </header>
  );
};

export default Header;
