const express=require("express");
const router=express.Router({mergeParams:true});

const Review=require("../models/review.js");
const Listing=require("../models/listing.js");

const wrapAsync=require("../utils/wrapAsync.js")

const {validateReview,isLoggedIn,isReviewAuthor}=require("../middleware.js");

const reviewController=require("../controllers/reviews.js");



//reviews Post route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));


//reviews delete route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.destoryReview));

module.exports=router;