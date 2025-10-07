const {verifyToken} = require('../utils/jwt')

function authMiddleWare(req,res,next){
    const token = req.cookies.token;
    console.log('authmiddle ware called ....')
    console.log('token is ',token)
    if(!token) {
        return res.status(401).json({messege:'authentication failed'});
    }

    try{
        if(token){
            const user = verifyToken(token);
            req.user = user; //Store the logged-in user on the request so that later code (like route handlers) can access it
            next();
        }
    }catch(err){
        return res.status(403).json({messege:'no token or expired token'});
    }
}
module.exports = authMiddleWare;