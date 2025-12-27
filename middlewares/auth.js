const{validateToken}=require('../utilitis/auth')

exports.checkForToken=function(req, res, next) {
    const token=req.cookies['token'];
    if(!token) return next();
    
    try {
        const payload=validateToken(token);
        req.user=payload;
        next();
       
        
    } catch (error) {
         next();
    }
}

    exports.onlyGrantAccessTo=function(role){
        return function(req,res,next){
            const token=req.cookies['token'];
             if(!token) return res.redirect('/');
            
    try {
        const payload=validateToken(token);
        if(payload.role===role) {
        req.user=payload;
        next();
        }
        else{
            return res.redirect('/');
        }
        
    } catch (error) {
        res.redirect('/');
    }
        }
        
    }
    exports.ensureAuthenticated = function(req,res,next){
        if(!req.user) return res.redirect('/login');
        return next();
    }