// This file can be used to pass a custom theme to AntD's ConfigProvider
// to match the Tailwind colors defined in tailwind.config.js

const theme = {
  token: {
    colorPrimary: "#4A90E2", // Primary
    colorSuccess: "#5E8D6C", // Home Health Accent
    colorInfo: "#4A90E2",
    colorTextBase: "#333333", // Text Light
  },
  components: {
    // Customize specific AntD components here if needed
  },
};

export default theme;
