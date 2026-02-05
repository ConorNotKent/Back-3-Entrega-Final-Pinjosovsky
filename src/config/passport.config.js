const passport=require("passport")
const passport_local=require("passport-local")
const passport_jwt=require("passport-jwt")
const userDao=require("../dao/userDao")
const userService= require("../service/userService")
const config=require("./config")

const UserDao= new userDao()
const UserService= new userService(UserDao)


const LocalStrategy=  passport_local.Strategy
const jwtStrategy=  passport_jwt.Strategy
const jwtExtractor= passport_jwt.ExtractJwt

const CookieExtractor=(req)=>{
    let token= null
    if(req && req.cookies){
        token=req.cookies["currentUser"]
    }
    return token

}

const initializePassport=()=>{
    passport.use("login", new LocalStrategy({
        usernameField: 'email',
        passwordField: 'password',
        passReqToCallback: true,
    }, async (req, username, password, done)=>{
        try {
            const user= await UserService.loginUser(username, password)
            if(!user){
                return done(null, false)
            }
            return done(null, user)   
        } catch (error) {
            return done(null, false)
        }
    })
);

    passport.use("jwt", new jwtStrategy({
        jwtFromRequest: jwtExtractor.fromExtractors([CookieExtractor]),
        secretOrKey: config.JWTpassword
    }, async(jwt_payload, done)=>{
        try {
            return done(null, jwt_payload)  
        } catch (error) {
            return done(null, error)
        }

    }));

}

module.exports={initializePassport}