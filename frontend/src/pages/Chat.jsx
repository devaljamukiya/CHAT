
import ChatBody from "../components/ChatBody";
import Sidebar from "../components/Sidebar";


function Chat() {
    

    return (
        <div className="chat">
            <Sidebar />
            <div className="chat__main">
                <ChatBody />
            </div>
        </div>
    )
}

export default Chat

