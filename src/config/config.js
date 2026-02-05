require('dotenv').config();

const config={
    PORT: process.env.PORT,
    MongoCon: process.env.MONGODB,
    JWTpassword: process.env.JWT_KEY
}

module.exports=config