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

// Endpoint GET dasar
app.get('/', (req, res) => {
    pool.query('SELECT * FROM biodata')
        .then(testData => {
            res.send(testData.rows);
        })
})

app.listen(port, () => {
    console.log(`App is running on port ${port}.`);
})