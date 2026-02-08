const Note = require('../models/Note')
const User = require('../models/User')

const getAllNotes = async (req, res) => {
  try {
    const response = await Note.find()
    if (!response) return res.status(404).json({
      message:"Data Not Found"
    })
    
    res.status(200).json({
      message: 'Fetched Successfully',
      notes: response
    })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const getUserNotes = async (req, res) => {
  try {
    const userId = req.userId

    const notes = await Note.find({ userId: userId }).sort({ updatedAt: -1 })

    res.status(200).json({
      message: 'User Notes Fetched',
      notes: notes
    })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const getNote = async (req, res) => {
  try {
    console.log('working')
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const postNote = async (req, res) => {
  try {
    const userId = req.userId
    const { note, mood, latitude, longitude, expiredChoice } = req.body

    //Retrieving username
    const {name} = await User.findById(userId,{name:true, _id:false})
    if(!name) return res.status(404).json({message:'User not found'})

    const response = await Note.create({
      note: note,
      mood: mood,
      userId: userId,
      userName: name,
      latitude: latitude,
      longitude: longitude,
      expiredChoice: expiredChoice || 'forever'
    })

     res.status(201).json({ data: response, message: 'Note Whispered' })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const updateNote = async (req, res) => {
  try {
    const userId = req.userId
    const { note } = req.body
    const { id } = req.params
    
    if (!note.trim()) return res.json({ message: 'Invalid Data' })
    
    const response = await Note.findOneAndUpdate(
      { _id: id, userId: userId },
      { note: note },
      {new: true}
    )

    res.json({
      message: 'Note Updated',
      data: response
    })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const deleteNote = async (req, res) => {
  try {
    const userId = req.userId
    const { id } = req.params
    
    const response = await Note.deleteOne({ _id: id, userId: userId })
    
    res.json({
      message:'Note Deleted'
    })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

module.exports = {getAllNotes, getUserNotes, getNote, postNote, updateNote, deleteNote}



