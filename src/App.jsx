import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import WaitlistPage from "./pages/WaitlistPage";

export default function App() {
  return (
    <ThemeProvider>
      <WaitlistPage />
    </ThemeProvider>
  );
}