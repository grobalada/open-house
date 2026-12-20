const bcrypt = require('bcrypt')
const User = require("../models/user.js");

let home = (req,res) => {
    res.render('home.ejs', {
        title: 'Home',
        user: req.session.user
    })
}

let ShowSignUpForm = (req,res) => {
    res.render('auth/sign-up.ejs', {
        title: 'Sign Up'
    })
}

let ShowSignInForm = (req,res) => {
    res.render('auth/sign-in.ejs', {
        title: 'Sign in'
    })
}

const signUp = async (req,res) => {
    
    const userInDatabase = await User.findOne({username: req.body.username})

    if (userInDatabase) {
        return res.send('Username already taken')
    }

    if (req.body.password !== req.body.confirmPassword) {
        return res.send('Password and Confirm Password does not match.')
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword
    console.log(req.body)

    await User.create(req.body)
    res.send('form submitted!')
}

const signIn = async (req,res) => {
    const userInDatabase = await User.findOne({username: req.body.username})

    if(!userInDatabase) {
        return res.send('Login failed. please try again.')
    }

    const validPassword = bcrypt.compareSync(req.body.password, userInDatabase.password)

    if (!validPassword) {
        return res.send('Login failed. Please try again.')
    }

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    res.redirect('/')

}

const SignOut = async (req,res) => {
    req.session.destroy()
    res.send('The user wants to sign out.')
}

const showDashboard = (req,res) => {

    if (!req.session.user) {
        return res.redirect('/auth/signin')
    }
    res.render('dashboard.ejs', {
        title: 'Dashboard',
        user: req.session.user
    })
}

module.exports = {
    home,
    ShowSignUpForm,
    signUp,
    ShowSignInForm,
    signIn,
    SignOut,
    showDashboard
}