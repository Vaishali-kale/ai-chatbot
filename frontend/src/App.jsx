import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);
const sendMessage = async () => {
  if (!message.trim()) return;

  try {
    setLoading(true);
    setReply("");

    const response = await axios.post(
      "https://sparkling-daffodil-e35233.netlify.app/api/chat",
      {
        message: message,
      }
    );

    setReply(response.data.reply);

  } catch (error) {
    console.error("API Error:", error);

    setReply(
      error.response?.data?.error ||
      "Error connecting to server."
    );

  } finally {
    setLoading(false);
  }
};
  return (
    <div className="container">
      <div className="chat-box">

        <h1>AI Chatbot</h1>

        <textarea
          placeholder="Ask something..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button onClick={sendMessage}>
          {loading ? "Thinking..." : "Send"}
        </button>

        {reply && (
          <div className="response">
            <h3>AI Response</h3>
            <p>{reply}</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;