import express from 'express'
import pg from 'pg'

const app = express()
const { Pool } = pg

const port = 3000

app.use(express.json())
app.use(
    express.urlencoded({ 
        extended: true,
    })
)

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mahasiswa',
    password: 'Ndaadaobay27',
    port: 5432,
})

// Endpoint GET dengan Error Handling & Console Log
app.get('/', (req, res) => {
    console.log("TEST DATA :");
    pool.query('SELECT * FROM biodata')
        .then(testData => {
            console.log(testData);
            res.send(testData.rows);
        })
        .catch((err) => {
            console.error(err);
            res.status(500).send('Internal Server Error');
        });
})

app.listen(port, () => {
    console.log(`App is running on port ${port}.`);
})