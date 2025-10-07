import React from 'react';
import { Card, Row, Col, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const Amenities = () => {
  const amenities = [
    { icon: '❤️', title: '24/7 Nursing Care', description: 'Round-the-clock professional nursing care to ensure the well-being of our residents.' },
    { icon: '💪', title: 'Physiotherapy Center', description: 'State-of-the-art physiotherapy facilities to aid in recovery and mobility.' },
    { icon: '🥗', title: 'Nutritious Meals', description: 'Delicious and healthy meals prepared by our in-house chefs, catering to individual dietary needs.' },
    { icon: '🧹', title: 'Housekeeping', description: 'Regular housekeeping services to maintain a clean and comfortable living environment.' },
  ];

  return (
    <section id="amenities" className="p-8 text-center">
      <Title level={2} className="mb-8">Our Amenities</Title>
      <Row gutter={[16, 16]} justify="center">
        {amenities.map((amenity, index) => (
          <Col key={index} xs={24} sm={12} md={6}>
            <Card>
              <div className="text-4xl mb-4">{amenity.icon}</div>
              <Title level={4}>{amenity.title}</Title>
              <Paragraph>{amenity.description}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
};

export default Amenities;
