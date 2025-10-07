import React from 'react';
import { Card, Row, Col, Typography } from 'antd';

const { Title, Paragraph } = Typography;
const { Meta } = Card;

const RoomTypes = () => {
  return (
    <section id="room-types" className="p-8 bg-gray-100 text-center">
      <Title level={2} className="mb-8">Room Types</Title>
      <Row gutter={[16, 16]} justify="center">
        <Col xs={24} sm={12} md={8}>
          <Card
            cover={<img alt="Private Room" src="https://via.placeholder.com/400x250" />}
          >
            <Meta
              title="Private Rooms"
              description="Enjoy your own personal space in our fully-furnished private rooms, complete with an en-suite bathroom and serene views."
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8}>
          <Card
            cover={<img alt="Shared Room" src="https://via.placeholder.com/400x250" />}
          >
            <Meta
              title="Shared Rooms"
              description="Our shared rooms are perfect for those who enjoy companionship, offering a comfortable and social living arrangement."
            />
          </Card>
        </Col>
      </Row>
    </section>
  );
};

export default RoomTypes;
