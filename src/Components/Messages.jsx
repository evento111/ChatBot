export default function Messages({ chatId }) {
  const { loading, error, data } = useQuery(GET_MESSAGES, {
    variables: { chatId },
    skip: !chatId
  });

  if (!chatId) return <p>Select a chat to view messages 💬</p>;
  if (loading) return <p>Loading messages...</p>;
  if (error) return <p style={{ color: "red" }}>⚠️ Could not load messages</p>;

  return (
    <div className="messages">
      <h3>Messages</h3>
      {data?.messages?.length > 0 ? (
        data.messages.map((msg) => (
          <div key={msg.id} className="message">
            <strong>{msg.user?.display_name || "Anonymous"}:</strong> {msg.content}
          </div>
        ))
      ) : (
        <p>No messages yet</p>
      )}
    </div>
  );
}
