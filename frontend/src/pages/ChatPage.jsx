import React, { useEffect, useState } from "react";
import axios from "axios";

export default function ChatPage() {
  const [sessions, setSessions] = useState([]);
  const [activeSession, setActiveSession] = useState(null);
  const [history, setHistory] = useState([]);
  const [question, setQuestion] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/sessions")
      .then(r => setSessions(r.data));
  }, []);

  const startNewChat = () => {
    axios.post("http://localhost:5000/api/start-session")
      .then(r => {
        setActiveSession(r.data.sessionId);
        loadHistory(r.data.sessionId);
      });
  };

  const loadHistory = (id) => {
    axios.get(`http://localhost:5000/api/history/${id}`)
      .then(r => setHistory(r.data));
  };

  const ask = () => {
    if (!question.trim()) return;
    axios.post(`http://localhost:5000/api/ask/${activeSession}`, { question })
      .then(r => {
        setHistory([...history, r.data]);
        setQuestion("");
      });
  };

  return (
    <div className="flex h-screen">

      {/* Left Panel */}
      <div className="w-60 bg-gray-300 dark:bg-gray-800 p-4">
        <button className="w-full bg-green-600 text-white p-2 rounded mb-4"
          onClick={startNewChat}>New Chat</button>

        {sessions.map(s => (
          <div key={s.id}
            className="p-2 bg-white dark:bg-gray-700 mt-2 cursor-pointer"
            onClick={() => { setActiveSession(s.id); loadHistory(s.id); }}>
            {s.title}
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 overflow-y-scroll">
        <div className="space-y-4">
          {history.map((h, i) => (
            <div key={i} className="p-4 bg-white dark:bg-gray-700 rounded">
              <p><b>Q:</b> {h.question}</p>
              <p><b>Answer:</b> {h.response}</p>

              <table className="w-1/2 mt-2 border">
                <tbody>
                  {h.table.map((row) => (
                    <tr key={row.id} className="border">
                      <td className="border p-2">{row.id}</td>
                      <td className="border p-2">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {activeSession && (
          <div className="mt-4 flex gap-2">
            <input
              className="flex-1 border p-2"
              placeholder="Ask something..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <button
              className="bg-blue-600 text-white px-4 rounded"
              onClick={ask}>
              Send
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
