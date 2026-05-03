const app = (require('express'));
const cors = require('cors');

const port = 3000

app.use(cors())

app.get('/',(req,res)=>{
    res.send("hello, there!. Go to /api/ping for main app functionality")
})

app.get('/api/ping',(req,res)=>{
        res.json({message:"Pulsing", serverTime: performance.now()})
})

app.listen(port,()=>{console.log(`App running on port: ${port}`)})