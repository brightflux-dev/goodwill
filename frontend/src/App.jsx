import React from "react";
import { Layout } from "antd";
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";
import Amenities from "./Amenities.jsx";
import RoomTypes from "./RoomTypes.jsx";
import DailyLife from "./DailyLife.jsx";
import Commitment from "./Commitment.jsx";

const { Content, Footer } = Layout;

function App() {
  return (
    <Layout>
      <Header />
      <Content>
        <Hero />
        <Amenities />
        <RoomTypes />
        <DailyLife />
        <Commitment />
      </Content>
      <Footer style={{ textAlign: "center" }}>
        Goodwill Nursing and Physiotherapy Care ©2025 Created with Ant Design
        and Tailwind CSS
      </Footer>
    </Layout>
  );
}

export default App;
