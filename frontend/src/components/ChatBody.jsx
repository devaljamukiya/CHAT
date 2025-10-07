

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const ChatBody = () => {
  const navigate = useNavigate();
  const [messageList, setMessageList] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const user = localStorage.getItem('token');
  const { id, isGroup } = useParams();
  const chat = { group_id: parseInt(id), isGroup: isGroup === 'true' };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    window.location.reload();
  };

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const url = chat.isGroup
          ? 'http://localhost:3000/message/group/get'
          : 'http://localhost:3000/message/get';

        const body = chat.isGroup
          ? JSON.stringify({ groupId: chat.group_id })
          : JSON.stringify({ userId: chat.group_id });

        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${user}`,
          },
          body,
        });

        const data = await response.json();

        if (response.ok && Array.isArray(data.data)) {
          setMessageList(data.data);
        } else {
          setMessageList([]);
        }
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, [user]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;
    try {
      const payload = chat.isGroup
        ? { message: newMessage, groupId: chat.group_id }
        : { message: newMessage, receiverId: chat.group_id };

      const url = chat.isGroup
        ? 'http://localhost:3000/message/group/send'
        : 'http://localhost:3000/message/send';

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setNewMessage('');
      }
    } catch (error) {
      console.error('Message sending error:', error);
    }
  };

  return (
    <>
      <header className="chat__mainHeader">
        <button className="leaveChat__btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <div className="message__container">
        <div className="message__chats">
          {messageList.length === 0 ? (
            <p>No messages yet</p>
          ) : (
            messageList.map((msg) => (
              <div key={msg.id} className={`message__${msg.senderId === user ? 'sender' : 'recipient'}`}>
                <p>{msg.senderName || (msg.senderId === user ? 'You' : user.username)}</p>
                <p>{msg.message}</p>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="chat__footer">
        <form className="form" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder="Write message"
            className="message"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
          <button className="sendBtn">SEND</button>
        </form>
      </div>
    </>
  );
};

export default ChatBody;
