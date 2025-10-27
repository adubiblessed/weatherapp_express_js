const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({path: './config.env'})
const app = require('./app')


const port = 3000;

const start = async ()=>{
    try{
        await mongoose.connect(process.env.DATABASE)
        console.log("database connected")
        app.listen(port, ()=> {
            console.log(`server is listeneing  at ${port}`)
        });
    }catch(error){
        console.log(error)
    }
}
start()

// const port = 3000;
// app.listen(port, () => {
//     console.log(`App running at port ${port}`)
// });