
const db = require('../database/db');

// GET COURSE DATA
const getcoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courselist");

        let result = await collection.find({}).toArray();

        res.status(200).send({
            status: 200,
            message: result
        });

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Something went wrong " + error.message
        });
    }
};


// INSERT COURSE DATA
const insertcoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courselist");

        let result = await collection.insertOne(req.body);

        if (result.acknowledged) {
            res.status(201).send({
                status: 201,
                message: "Course inserted successfully"
            });
        } else {
            res.status(400).send({
                status: 400,
                message: "Course not inserted"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Course not inserted " + error.message
        });
    }
};


// UPDATE COURSE DATA
const updatecoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courselist");

        let result = await collection.updateOne(
            { name: req.query.name },
            { $set: req.body }
        );

        if (result.matchedCount > 0) {
            res.status(200).send({
                status: 200,
                message: "Course updated successfully"
            });
        } else {
            res.status(404).send({
                status: 404,
                message: "Course not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Course not updated " + error.message
        });
    }
};


// DELETE COURSE DATA
const deletecoursedata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("courselist");

        let result = await collection.deleteOne({
            name: req.params.name
        });

        if (result.deletedCount > 0) {
            res.status(200).send({
                status: 200,
                message: "Course deleted successfully"
            });
        } else {
            res.status(404).send({
                status: 404,
                message: "Course not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Course not deleted " + error.message
        });
    }
};


module.exports = {
    getcoursedata,
    insertcoursedata,
    updatecoursedata,
    deletecoursedata
};
