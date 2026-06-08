const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/contacts")
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("❌ MongoDB Connection Error:", err);
});

// =====================
// Schemas & Models
// =====================

// Contact Schema
const ContactSchema = new mongoose.Schema({
    name: String,
    email: String,
    subject: String,
    message: String
});

const Contact = mongoose.model("Contact", ContactSchema);

// Visitor Schema
const VisitorSchema = new mongoose.Schema({
    ip: String,
    date: {
        type: Date,
        default: Date.now
    }
});

const Visitor = mongoose.model("Visitor", VisitorSchema);

// =====================
// APIs
// =====================

// Contact Save
app.post("/contact", async (req, res) => {

    try {

        const newContact = new Contact({
            name: req.body.name,
            email: req.body.email,
            subject: req.body.subject,
            message: req.body.message
        });

        await newContact.save();

        res.json({
            success: true,
            message: "Message Saved Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });
    }
});

// Add Visitor
app.post("/add-visitor", async (req, res) => {
    await Visitor.create({
        ip: req.ip
    });

    res.json({ success: true });
});

// Dashboard Stats
app.get("/dashboard-stats", async (req, res) => {

    const totalViews = await Visitor.countDocuments();
    const totalMessages = await Contact.countDocuments();

    res.json({
        totalViews,
        totalMessages,
        totalProjects: 5,
        resumeDownloads: 10
    });

});

// Server Start
app.listen(5000, () => {
    console.log("Server Running");
});
app.get("/messages", async (req, res) => {

    try {

        const messages = await Contact.find().sort({ _id: -1 });

        res.json(messages);

    } catch (err) {

        res.status(500).json({
            message: "Error fetching messages"
        });

    }

});