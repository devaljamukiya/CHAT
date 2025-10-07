const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const cors = require('cors');
const sequelize = require('./Config/db');

const app = express();
const server = http.createServer(app);
io = socketIO(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        credentials: true,
    }
});

app.use(cors());
app.use(express.json());

const user = require('./Models/user');
const Messages = require('./Models/message');
const Group = require('./Models/Group');
const GroupMember = require('./Models/Groupmember');

const userroutes = require('./Routes/userroutes');
const messageroutes = require('./Routes/messageroutes');
const grouproutes = require('./Routes/grouproutes');

app.use('/user', userroutes);
app.use('/message', messageroutes);
app.use('/group', grouproutes);


sequelize.authenticate()
    .then(() => {
        console.log('Database Connected Successfully');
        return sequelize.sync();
    })
    .catch(err => console.error('Database connection error:', err));


io.on('connection', (socket) => {
    console.log("User Connected", socket.id)


    socket.on("sendMessage", async (messageData) => {
        try {
            const { senderId, receiverId, message } = messageData
            // console.log(messageData)
            let response = await Messages.create({
                senderId,
                receiverId,
                message:message
            })
            console.log("sent message", response);

            io.to(receiverId).emit('receiveMessage', {
                senderId,
                message: message
            })

        }
        catch (error) {
            console.log('error sending message', error)
        }
    })

    socket.on("groupMessage", async (messageData) => {
        try {
            const { senderId, groupId, message } = messageData

            let response = await Messages.create({
                senderId,
                groupId,
                message: message
            })
            console.log("group message", response)


            io.to(groupId).emit('receivegroupmessage', {
                senderId,
                groupId,
                message: message,
            })

        }
        catch (error) {
            console.log('error sending group message', error)
        }
    })

    socket.on("joingroup",(groupId)=>{
        console.log('join group',(groupId))
        socket.join(groupId)
    })

    socket.on("leavegroup",(groupId)=>{
        console.log('leave group ',(groupId))
        socket.leave(groupId)
    })

    socket.on("disconnect",()=>{
        console.log('user disconnect',socket.id)
        
    })
})

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

