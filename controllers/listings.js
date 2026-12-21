const Listing = require('../models/listing')

// controller functions go here
const index = async (req, res) => {
    allListings = await Listing.find()
    console.log(allListings)
    res.render('listings/index.ejs', {
        listings: allListings
    })    
}

const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}

const create = async (req,res) => {
    if (req.body.image === '') {
        delete req.body.image
    }

    const newListing = await Listing.create(req.body)
    console.log(newListing)
    res.redirect('/')
}

const show = async (req,res) => {
   const foundListing =  await Listing.findById(req.params.listingId)

   if (!foundListing) {
    return res.render('error.ejs', {
        message: 'Listing not found'
    })
   }

    res.render('listings/show.ejs', {
        listing: foundListing
    })
}

const edit = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    if (!foundListing) {
        res.render('error.ejs', {
            message: 'Listing not found'
        })
    }
    res.render('listings/edit.ejs',{
        listing: foundListing
    })
}

const update = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    if (!foundListing) {
        res.render('error.ejs', {
            message: 'Listing not found'
        })
    }

    await Listing.findByIdAndUpdate(req.params.listingId,req.body)
    res.redirect(`/listings/${req.params.listingId}`)
}

const deleteListing = async (req,res) => {
    await Listing.findOneAndDelete(req.params.listingId)
    res.redirect('/listings')
}
module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteListing
}