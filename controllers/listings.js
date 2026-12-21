const Listing = require('../models/listing')

// controller functions go here
const index = (req, res) => {
    res.render('listings/index.ejs')
}

const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}

module.exports = {
    index,
    showNewForm
}