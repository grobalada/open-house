// --------------- IMPORTS ------------------- //
const dotenv = require("dotenv")
dotenv.config()
const express = require("express")
const app = express()

const mongoose = require("mongoose")
const methodOverride = require("method-override")
const morgan = require("morgan")
const session = require('express-session')
const passUserToView = require('./middleware/pass-user-to-view')

const authCtril = require('./controllers/auth')

// ---------- MONGODB CONNECTION ------------- //
mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on("connected", () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

// -------------- MIDDLEWARE ----------------- //
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride("_method"))
app.use(express.static('public'))
app.use(morgan('dev'))
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7
  }
}))
app.use(passUserToView)

// ---------------- ROUTES ------------------- //
app.get('/', authCtril.home)
app.get('/auth/signup',authCtril.showSignUpForm)
app.post('/auth/signup', authCtril.signUp)
app.get('/auth/signin', authCtril.showSignInForm)
app.post('/auth/signin', authCtril.signIn)
app.delete('/auth/signout', authCtril.signOut)
app.get('/dashboard', authCtril.showDashboard)

app.delete('/*splat',(req,res) => {
  res.render('error.ejs', {
    message: '404 Page Not Found.'
  })
})
// ------------ SERVER LISTENING ------------- //
// Set the port from environment variable or default to 3000
const port = process.env.PORT ? process.env.PORT : "3000"

app.listen(port, () => {
  console.log(`The express app is ready on port ${port}!`)
})