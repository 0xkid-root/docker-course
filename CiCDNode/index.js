import express from 'express';

const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
    return res.json({ message: 'Hello from the server!' });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}!`);
});
