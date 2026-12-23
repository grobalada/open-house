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

    req.body.owner = req.session.user._id
    const newListing = await Listing.create(req.body)
    console.log(newListing)
    res.redirect('/')
}

const show = async (req,res) => {
   const foundListing =  await Listing.findById(req.params.listingId).populate('owner', 'username').populate('questions.author','username')

   if (!foundListing) {
    return res.render('error.ejs', {
        message: 'Listing not found'
    })
   }

   let userHasFavorited = false

   if (req.session.user) {
    userHasFavorited = foundListing.favoritedByUsers.includes(req.session.user._id)
   }

    res.render('listings/show.ejs', {
        listing: foundListing,
        userHasFavorited: userHasFavorited
    })
}

const edit = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId)

    if (!foundListing.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', {
            message: 'Only the owner can do this.'
        })
    }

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
    
    if (!foundListing.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', {
            message: 'Only the owner can do this.'
        })
    }

    if (!foundListing) {
        res.render('error.ejs', {
            message: 'Listing not found'
        })
    }

    await Listing.findByIdAndUpdate(req.params.listingId,req.body)
    res.redirect(`/listings/${req.params.listingId}`)
}

const deleteListing = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    
    if (!foundListing.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', {
            message: 'Only the owner can do this.'
        })
    }

    await Listing.findOneAndDelete(req.params.listingId)
    res.redirect('/listings')
}

const favorite = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId)

    if (!foundListing) {
    res.render('error.ejs', {
        message: 'Listing not found'
    })
    }

    foundListing.favoritedByUsers.addToSet(req.session.user._id)
    await foundListing.save()

    res.redirect(`/Listings/${req.params.listingId}`)
}

const unfavorite = async (req,res) => {
    const foundListing = await Listing.findById(req.params.listingId)

    if (!foundListing) {
    res.render('error.ejs', {
        message: 'Listing not found'
    })
    }

    foundListing.favoritedByUsers.pull(req.session.user._id)
    await foundListing.save()

    res.redirect(`/Listings/${req.params.listingId}`)
}



module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteListing,
    favorite,
    unfavorite
}