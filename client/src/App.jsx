import { useState } from "react";
import "./App.css";
import { useEffect } from "react";
import { socket } from "./socket";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {
    if (!message.trim()) return;

    const data = {
      text: message,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("send_message", data);
    setMessage("");
  };

  useEffect(() => {
    socket.on("recieve_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });
    return () => {
      socket.off("recieve_message");
    };
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Socket.IO Chat App</h1>

      <div
        style={{
          border: "1px solid gray",
          height: "300px",
          overflowY: "scroll",
          padding: 10,
          marginBottom: 10,
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}>
            <p>
              {msg.text}
              <small> ({msg.time})</small>
            </p>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Enter message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
  return (
    <div style={{ padding: 20 }}>
      <h1>Socket.IO Chat App</h1>

      <div
        style={{
          border: "1px solid gray",
          height: "300px",
          overflowY: "scroll",
          padding: 10,
          marginBottom: 10,
        }}
      >
        {messages.map((msg, index) => (
          <div key={index}>
            <p>
              {msg.text}
              <small> ({msg.time})</small>
            </p>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Enter message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
