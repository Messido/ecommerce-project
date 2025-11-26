import jwt from "jsonwebtoken"

const makeToken = (res, userID ) => {
    const token = jwt.sign({userID} ,process.env.JWT_SECRET , { expiresIn : "30d"})

    res.cookie("jwt" , token , {
        maxAge : 24 * 60 * 60 * 60 * 1000 , 
        httpsOnly : true , 
        sameSite : "strict" ,   

    })
    
    return token 
}

export default makeToken