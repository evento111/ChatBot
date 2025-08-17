import React, { useState } from 'react';
import { NhostProvider } from '@nhost/react';
import { ApolloProvider } from '@apollo/client';
import nhost from './nhost';
import client from './apolloClient';
import ChatList from './Components/ChatList';
import Messages from './Components/Messages';

export default function App() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <NhostProvider nhost={nhost}>
      <ApolloProvider client={client}>
        <div className="app-container">
          <aside className="sidebar">
            <h2 className="sidebar-title">Chats</h2>
            <ChatList onSelectChat={setSelectedChat} />
          </aside>
          <main className="main-content">
            {selectedChat ? (
              <Messages chatId={selectedChat} />
            ) : (
              <div className="no-chat">Select a chat to start messaging 💬</div>
            )}
          </main>
        </div>
      </ApolloProvider>
    </NhostProvider>
  );
}
