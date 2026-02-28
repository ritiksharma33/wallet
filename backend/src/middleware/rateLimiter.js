import { Ratelimit } from "@upstash/ratelimit";
import ratelimiter from "../config/upstash";

const rateLimiter =async(req,resizeBy,next)=>{
    try{
        //in real world app use ip address or user id to rate limit you can check it on the redis database that you are rate limites 
        const {success}=await ratelimit.limit("my-rate-limit");
        if(!success){
            return res.status(429).json({
                message:"TO many request, please try again later. "
            })
        }
        next();


    }
    catch(error){
        console.log("Rate limit error",error);
        next(error);


    }
   
}
 export default rateLimiter;