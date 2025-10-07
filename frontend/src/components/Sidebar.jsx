import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const [group, setGroup] = useState([]);
  const [users, setUsers] = useState([]);
  const [alluser, setAlluser] = useState(false);
  const [chat, setChat] = useState(null);


  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchGroup = async () => {
      try {
        const response = await fetch("http://localhost:3000/group/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        // console.log(response)
        const data = await response.json();
        // console.log(data)
        if (response.ok) {
          setGroup(data);
        }
      } catch (error) {
        console.log('Group fetching error:', error);
      }
    };

    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:3000/user/", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          setUsers([]);
        }
      } catch (error) {
        setUsers([]);
      }
    };




    fetchUsers();
    fetchGroup();
  }, [token]);

  const userlist = () => {
    setAlluser(!alluser);
  };

  const selectchat = (chatId, isGroup) => {
    setChat({ id: chatId, isGroup });

  };
  // console.log(chat)
  return (
    <div className="chat__sidebar">
      <h2>Chat</h2>
      <div>
        <button onClick={userlist}>Chat</button>
        {alluser && (
          <div>
            {users.length > 0 ? (
              users.map((user) => (
                <Link
                  to={`/chat/${user.user_id}/false`}
                  key={user.user_id}
                  onClick={() => selectchat(user.user_id, false)}
                >
                  <p>{user.username}</p>
                </Link>
              ))
            ) : (
              <p>No users available</p>
            )}
          </div>
        )}
      </div>

      <Link to="/create-group">
        <button>Create Group</button>
      </Link>

      <div>
        <div className="chat__users">
          {group.map((groupItem) => (
            // console.log(groupItem),
            <Link to={`/chat/${groupItem.group_id}/${true}`} key={groupItem.group_id} onClick={() => selectchat(groupItem.group_id, true)}>
              {groupItem.message}
              <p>{groupItem.group_name}</p>
            </Link>
          ))}
        </div>
      </div>
      {chat && (
        // console.log(chat),
        <div className="chat__body">
          {/* <p>Selected Chat ID: {chat.id}</p>
          <p>Is Group: {chat.isGroup ? "Yes" : "No"}</p> */}
        </div>
      )}
    </div>
  );
};

export default Sidebar;
