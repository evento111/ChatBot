// src/components/ChatList.js
import React from "react";
import { useQuery } from "@apollo/client";
import { GET_CHATS } from "./graphql/queries";

export default function ChatList({ onSelectChat }) {
  const { loading, error, data } = useQuery(GET_CHATS);

  if (loading) return <p>Loading chats...</p>;
  if (error) {
    console.error("Error fetching chats:", error);
    return <p style={{ color: "red" }}>⚠️ Could not load chats. Check backend.</p>;
  }

  return (
    <div className="chat-list">
      <h2>Chats</h2>
      {data?.chats?.length > 0 ? (
        <ul>
          {data.chats.map((chat) => (
            <li key={chat.id} onClick={() => onSelectChat(chat.id)}>
              {chat.name}
            </li>
          ))}
        </ul>
      ) : (
        <p>No chats available</p>
      )}
    </div>
  );
}
