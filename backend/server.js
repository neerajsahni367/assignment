
const express= require('express');
const app = express();
const cors= require('cors');
require('dotenv').config(); 
const PORT= process.env.PORT || 5000;
console.log(`Allowed Origin: ${process.env.ALLOW_ORIGIN}`);

const allowedOrigin = process.env.ALLOWED_ORIGIN || "http://localhost:5173";

const routes = require('./routes/dataset.routes');

app.use(cors({origin:function(origin, callback){
    if(!origin){
        callback(null, true);
    }else if(allowedOrigin.includes(origin)){
        callback(null, true);
    } else { callback(new Error('Not allowed by CORS'));}
    
        }}));
app.use(express.json());
app.use('/api', routes);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
