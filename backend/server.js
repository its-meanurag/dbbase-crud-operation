import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';  
import propertyRoutes from './routes/property.js';// Importing the property routes  
import { sql } from './config/db.js'; // Importing the database connection

import twilio from 'twilio';

const accountSid = 'ACff37bd652626293fb8d74476fea64365';
const authToken = 'e513296af3804076cc6f49e7c1f29b20';

const client = twilio(accountSid, authToken);

client.verify.v2
  .services("VAe46d2ea13ea9e1645c5f97e2a18fabfb")
  .verifications
  .create({ to: '+919425470628', channel: 'sms' })
  .then(verification => console.log(verification.sid))
  .catch(error => console.error('Twilio Error:', error));

 // Load environment variables from .env file
dotenv.config();
const app=express();
app.use(cors());
app.use(morgan('dev')); // Logging middleware
app.use(express.json()); // Middleware to parse JSON bodies


async function initdb(){
  try {
    await sql` 
    CREATE TABLE IF NOT EXISTS properties(
      id SERIAL PRIMARY KEY,
  societyname VARCHAR(255) NOT NULL,
  footfall INT NOT NULL,
  address VARCHAR(555) NOT NULL,
  location VARCHAR(100) NOT NULL,
  venuetype VARCHAR(50) NOT NULL,
  email VARCHAR(100),
  image VARCHAR(500) NOT NULL,
  image2 VARCHAR(500),
  image3 VARCHAR(500),
  image4 VARCHAR(500),
  description TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

    
    )
    
    `
    console.log('dabatabase initialized successfully');
    
  } catch (error) {
    console.error('Error initializing database:', error);
    
  }
}
const PORT= process.env.PORT; // Default to 5000 if PORT is not set


initdb().then(()=>{

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
})
app.get('/', (req, res) => {
  res.send('Welcome to the backend server!');
});

app.use('/property', propertyRoutes);

