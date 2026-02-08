const express = require('express')
const {getUserHandler, editUserHandler, deleteUserHandler} =require('../../controllers/userController')

const router = express.Router()

router.route('/user')
  .get(getUserHandler)
  .put(editUserHandler)
  .delete(deleteUserHandler)

module.exports = router