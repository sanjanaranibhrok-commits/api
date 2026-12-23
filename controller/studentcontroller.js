const db = require('../database/db');

// GET STUDENT DATA
const getstudentdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("studentlist");

        let result = await collection.find({}).toArray();

        res.status(200).send({
            status: 200,
            message: "Student data fetched successfully",
            "data": result
        });

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Something went wrong " + error.message
        });
    }
};


// INSERT STUDENT DATA
const insertstudentdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("studentlist");

        let result = await collection.insertOne(req.body);

        if (result.acknowledged === true) {
            res.status(201).send({
                status: 201,
                message: "Record inserted successfully"
            });
        } else {
            res.status(400).send({
                status: 400,
                message: "Please try again later"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Something went wrong " + error.message
        });
    }
};


// UPDATE STUDENT DATA
const updatestudentdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("studentlist");

        let result = await collection.updateOne(
            { name: req.query.name },
            { $set: req.body }
        );

        if (result.matchedCount > 0) {
            res.status(200).send({
                status: 200,
                message: "Student updated successfully"
            });
        } else {
            res.status(404).send({
                status: 404,
                message: "Student not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Student not updated " + error.message
        });
    }
};


// DELETE STUDENT DATA
const deletestudentdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("studentlist");

        let result = await collection.deleteOne({
            name: req.params.name
        });

        if (result.deletedCount > 0) {
            res.status(200).send({
                status: 200,
                message: "Student deleted successfully"
            });
        } else {
            res.status(404).send({
                status: 404,
                message: "Student not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Something went wrong " + error.message
        });
    }
};


module.exports = {
    getstudentdata,
    insertstudentdata,
    updatestudentdata,
    deletestudentdata
};
