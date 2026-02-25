const express = require("express");
const Complaint = require("../models/Complaint");
const auth = require("../middleware/auth");
const multer = require("multer");

const upload = multer({ dest: "uploads/" });
const router = express.Router();

/* Create complaint */
router.post("/", auth(["user","admin"]), upload.array("files"), async (req,res)=>{
  const files = req.files?.map(f=>f.path) || [];

  const complaint = await Complaint.create({
    userId: req.user.id,
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    files
  });

  res.json(complaint);
});

/* Update status */
router.patch("/:id/status", auth(["staff","admin"]), async (req,res)=>{
  const { status } = req.body;

  if(!["Open","In Progress","Resolved"].includes(status)){
    return res.status(400).json({ msg:"Invalid status" });
  }

  const c = await Complaint.findById(req.params.id);
  c.status = status;
  await c.save();

  res.json(c);
/* Get my complaints */
router.get("/", auth(["user","admin","staff"]), async (req,res)=>{
  const data = await Complaint.find({ userId: req.user.id });
  res.json(data);
});

module.exports = router;