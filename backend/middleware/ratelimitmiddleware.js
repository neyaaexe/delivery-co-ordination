const ratelimit = require("express-rate-limit")

const limiter = ratelimit({
    windowMs:1*60*1000,
    limit:20,
    message:{
        success:false,
        message:'too many requests -_-'
    },
    standardHeaders:'draft-8',
    legacyHeaders:true
})

module.exports=limiter;
