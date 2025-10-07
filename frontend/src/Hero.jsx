import React from 'react';
import { Button, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const Hero = () => {
  return (
    <section
      className="h-[400px] bg-cover bg-center text-white text-center flex flex-col justify-center items-center"
      style={{ backgroundImage: "url('https://via.placeholder.com/1200x400')" }}
    >
      <div className="bg-black bg-opacity-50 p-8 rounded-lg">
        <Title level={1} className="text-white">A Place to Call Home: Compassionate Residential Care</Title>
        <Paragraph className="text-white text-lg">
          Welcome to Goodwill Residential Care Home, where we provide exceptional elder care and nursing services in a warm and supportive environment.
        </Paragraph>
        <Button type="primary" size="large" className="bg-green-500">Inquire Now</Button>
      </div>
    </section>
  );
};

export default Hero;
