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

// Konfigurasi Database PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mahasiswa',
    password: 'Ndaadaobay27',
    port: 5432,
})

// Jalankan Web Server Express
app.listen(port, () => {
    console.log(`App is running on port ${port}.`);
})