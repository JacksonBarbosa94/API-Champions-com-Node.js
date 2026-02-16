import createApp from './app';
import express from 'express';



const app = createApp();
const port = process.env.PORT;






app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});