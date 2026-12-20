const bcrypt = require('bcrypt')
const User = require("../models/user.js");

let home = (req,res) => {
    res.render('home.ejs', {
        user: req.session.user
    })
}

let showSignUpForm = (req,res) => {
    res.render('auth/sign-up.ejs')
}

let showSignInForm = (req,res) => {
    res.render('auth/sign-in.ejs')
}

const signUp = async (req,res) => {
    
    const userInDatabase = await User.findOne({username: req.body.username})

    if (userInDatabase) {
        return res.render('error.ejs', {message:'Username already taken'})
    }

    if (req.body.password !== req.body.confirmPassword) {
        return res.render('error.ejs', {
            message: 'Password and Confirm Password does not match.'
        })
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword
    
    const createdUser = await User.create(req.body)

    req.session.user = {
        username: createdUser.username,
        _id: createdUser._id
    }

    req.session.save(() => {
        res.redirect('/')
    })
}

const signIn = async (req,res) => {
    const userInDatabase = await User.findOne({username: req.body.username})

    if(!userInDatabase) {
        return res.render('error.ejs', {message: 'Login failed. please try again.'})
    }

    const validPassword = bcrypt.compareSync(req.body.password, userInDatabase.password)

    if (!validPassword) {
        return res.render('error.ejs', {message: 'Login failed. please try again.'})
    }

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    req.session.save(() => {
        res.redirect('/')
    })
}

const signOut = async (req,res) => {
    req.session.destroy(() => {
        res.redirect('/')
    })
    
}

const showDashboard = (req,res) => {
    res.render('dashboard.ejs')
}

module.exports = {
    home,
    showSignUpForm,
    signUp,
    showSignInForm,
    signIn,
    signOut,
    showDashboard
}