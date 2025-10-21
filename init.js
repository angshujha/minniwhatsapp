const mongoose = require("mongoose");
const Chat = require("./models/chat");
main()
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
let allchats = [{
    from:"Alice",
    to:"Bob",
    message:"Hello Bob!",
    created_at: new Date()
},{
    from:"Bob",
    to:"Alice",
    message:"Hi Alice!",
    created_at: new Date()
},{
    from:"Alice",
    to:"Bob",
    message:"How are you?",
    created_at: new Date()
},{
    from:"Bob",
    to:"Alice",
    message:"I'm good, thanks! How about you?",
    created_at: new Date()
},{
    from:"Alice",
    to:"Bob",
    message:"I'm doing well, thanks for asking!",
    created_at: new Date()
}
];

Chat.insertMany(allchats)
.then(() => console.log("All chats saved"))
.catch(err => console.log(err));
