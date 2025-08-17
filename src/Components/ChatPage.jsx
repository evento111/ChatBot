import React, { useState } from "react";
import ChatList from "./ChatList";
import Messages from "./Messages";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <ChatList onSelectChat={setSelectedChat} />
      <div style={{ flex: 1 }}>
        {selectedChat ? (
          <Messages chatId={selectedChat} />
        ) : (
          <p>Select a chat</p>
        )}
      </div>
    </div>
  );
}
