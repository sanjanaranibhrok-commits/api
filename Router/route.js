const express = require("express");
const router = express.Router();

const st=require('../controller/studentcontroller')
const th=require('../controller/teachercontroller')
const cd=require('../controller/coursecontroller')

router.get("/getstudent",st.getstudentdata)
router.post("/insertstudent",st.insertstudentdata)
router.put("/updatestudent",st.updatestudentdata)
router.delete("/deletestudent/:name", st.deletestudentdata)

router.get("/getteacher",th.getteacherdata) 
router.post("/insertteacher",th.insertteacherdata)
router.put("/updateteacher", th.updateteacherdata)
router.delete("/deleteteacher/:name",th.deleteteacherdata )

router.get("/getcourse", cd.getcoursedata)
router.post("/insertcourse",cd.insertcoursedata)
router.put("/updatecourse", cd.updatecoursedata)
router.delete("/deletecourse/:name",cd.deletecoursedata )
module.exports=router