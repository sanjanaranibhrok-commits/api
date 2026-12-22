const db = require('../database/db');

// GET TEACHER DATA
const getteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacherlist");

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


// INSERT TEACHER DATA
const insertteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacherlist");

        const teacherData = {
            ...req.body,
            name: req.body.teaname || req.body.name
        };

        let result = await collection.insertOne(teacherData);

        if (result.acknowledged === true) {
            res.status(201).send({
                status: 201,
                message: "Teacher inserted successfully",
                data: teacherData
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


// UPDATE TEACHER DATA
const updateteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacherlist");

        const oldName = req.query.name;

        if (!oldName) {
            return res.status(400).send({
                status: 400,
                message: "Old teacher name is required"
            });
        }

        const teacherData = {
            ...req.body,
            name: req.body.teaname || req.body.name
        };

        delete teacherData._id;

        let result = await collection.updateOne(
            { name: oldName },
            { $set: teacherData }
        );

        if (result.matchedCount > 0) {
            res.status(200).send({
                status: 200,
                message: "Teacher updated successfully"
            });
        } else {
            res.status(404).send({
                status: 404,
                message: "Teacher not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Teacher not updated " + error.message
        });
    }
};


// DELETE TEACHER DATA
const deleteteacherdata = async (req, res) => {
    try {
        let database = await db();
        let collection = database.collection("teacherlist");

        let result = await collection.deleteOne({
            name: req.params.name
        });

        if (result.deletedCount > 0) {
            res.status(200).send({
                status: 200,
                message: "Teacher deleted successfully"
            });
        } else {
            res.status(404).send({
                status: 404,
                message: "Teacher not found"
            });
        }

    } catch (error) {
        res.status(500).send({
            status: 500,
            message: "Teacher not deleted " + error.message
        });
    }
};


// EXPORT ALL FUNCTIONS
module.exports = {
    getteacherdata,
    insertteacherdata,
    updateteacherdata,
    deleteteacherdata
};
