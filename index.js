const express =require("express");
const app = express();
const port = 3000;
const path = require("path");
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());7
app.use(express.urlencoded({ extended: true }));
const methodOverride = require("method-override");
app.use(methodOverride("_method")); 
const Chat = require("./models/chat");
const mongoose = require("mongoose");
const expressLayouts = require("express-ejs-layouts");
app.use(expressLayouts);
app.set("layout", "layouts/boilerplate");
main()
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}
app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/chats", async (req, res) => {
    let chats = await Chat.find({});
    res.render("index.ejs", { chats });
});
app.get("/chats/new", (req, res) => {
    res.render("new.ejs");
});
app.post("/chats", async (req, res) => {
    const { from, to, message } = req.body;
    const chat = new Chat({ from, to, message, created_at: new Date() });
    await chat.save();
    res.redirect("/chats");
});
app.put("/chats/:id", async (req, res) => {
    const { id } = req.params;
    const chat = await Chat.findById(id);
    chat.message = req.body.message;
    await chat.save();
    res.redirect("/chats");
});
app.get("/chats/:id/edit", async (req, res) => {
    const { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
});
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
