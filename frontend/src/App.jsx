import React, { useState } from "react";
import ChatPage from "./pages/ChatPage";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="flex justify-between p-4 bg-gray-200 dark:bg-gray-900">
        <h1 className="text-xl font-bold">ChatGPT Lite</h1>
        <button
          className="px-4 py-1 bg-blue-500 text-white rounded"
          onClick={() => setDark(!dark)}
        >
          Toggle Theme
        </button>
      </div>
      <ChatPage />
    </div>
  );
}
