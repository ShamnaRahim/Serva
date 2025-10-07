const {verifyToken} = require('../utils/jwt')


function adminAuth(req,res,next){

    try{
        const token = req.cookies.token;
        console.log('----Admin middleware called------');
        console.log('token is:',token)

        if(!token) return res.status(401).json({error:'Authentication Required'});

        const admin = verifyToken(token)
        req.admin = admin

        if(admin.role !== 'admin'){
            return res.status(403).json({error:'Authentication denied: Admins only'})
        }
        next();
    }catch(err){

        console.log('Admin middleware error',err)
        return res.status(403).json({error:'Invalid or expired token'})

    }
}