import dotenv from 'dotenv'
import app from './app.js'
dotenv.config()

const port = process.env.PORT;
app.get('/', (req, res) => {
    res.send('Server is running');
  });

app.listen(port, ()=>{
    console.log(`Server is running on ${port}`)
})