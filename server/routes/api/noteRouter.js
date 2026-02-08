const express = require('express')
const { getAllNotes, getUserNotes, getNote, updateNote, postNote, deleteNote } = require('../../controllers/noteController')
const verifyJWT = require('../../middleware/verifyJWT')

const router = express.Router()

// ========= Public Route =========
router.get('/all-notes', getAllNotes)

// ========= Protected Route =========
router.use(verifyJWT)

router.get('/user-notes', getUserNotes)
router.post('/note',postNote)
router.route('/note/:id')  
  .get(getNote)
  .put(updateNote)
  .delete(deleteNote)

module.exports = router