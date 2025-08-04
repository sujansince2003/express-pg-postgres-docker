import pool from "../config/db";

const createUserTable = async () => {
    const queryText = `
    CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
    
    `
    try {

        await pool.query(queryText)
        console.log("USER TABLE CREATED SUCCESSFULLY")
    } catch (error) {
        console.log("Error while creating user table")
    }
}

export default createUserTable;