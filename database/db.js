const { MongoClient } = require('mongodb');

//const url = "mongodb://127.0.0.1:27017";
const url ="mongodb+srv://sanjanaranibhrok_db_user:TEc7i3Kw4ipvuiMx@cluster0.ine3jg5.mongodb.net/"
const client = new MongoClient(url);
const dbname="sample_mflix";
async function connectDB() {
    await client.connect();

    console.log("MongoDB Connected Successfully");

    const db = client.db(dbname);

    return db;
}

module.exports = connectDB;
