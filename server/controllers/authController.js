const User = require('../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const signUpHandler = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Basic validation
    if (!name || !email || !password) return res.status(400).json({ message: 'Invalid Credentials' })
    
    const existingUser = await User.findOne({ email: email })
    if (existingUser) return res.status(409).json({
      message: 'User Already Exists'
    })

    const hashedPassword = await bcrypt.hash(password, 10)

    //Data Creation
    const user = await User.create({
      name: name,
      email: email,
      password: hashedPassword
    })

    res.status(201).json({
      message: "User Created",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    })

  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const loginHandler = async (req, res) => {
  try {
    const { email, password } = req.body
    
    if (!email || !password) return res.status(400).json({
      message:'Invalid Credentials'
    })

    const user = await User.findOne({ email: email })
    if (!user) return res.status(404).json({
      message:'User Not Found'
    })

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) return res.status(401).json({ message: 'Invalid Credentials' })
    
    //Generating Tokens (Access, Refresh)
    const accessToken = jwt.sign(
      { userId: user._id },
      process.env.ACCESS_TOKEN_SECRET,
      {expiresIn:'45m'}
    )

    const refreshToken = jwt.sign(
      { userId: user._id },
      process.env.REFRESH_TOKEN_SECRET,
      {expiresIn:'1d'}
    )

    //Sending the Response
    res.status(200).json({
      message: 'Login Successfull',
      access: accessToken,
      refresh: refreshToken,
      user: {
        _id: user._id, 
        name: user.name,
        email: user.email
      }
    })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

const refreshHandler = async (req, res) => {
  try {
    const { refreshToken } = req.body
    if (!refreshToken) return res.status(401).json({
      message:'Refresh Token Missing'
    })
    
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET)
    if (!decoded) return res.status(403).json({
      message: 'Invalid Refresh Token'
    })

    const newAccessToken = jwt.sign(
      { userId: decoded.userId },
      process.env.ACCESS_TOKEN_SECRET,
      {expiresIn:'45m'}
    )

    res.status(201).json({
      message: 'New AccessToken Issued',
      accessToken: newAccessToken
    })
  }
  catch (err) {
    res.status(500).json({message: err.message})
  }
}

module.exports = {signUpHandler, loginHandler, refreshHandler}