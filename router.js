const express = require("express");
const router = express.Router();
const student = require("./controller/student");
const validateStudent = require("./middleware/validate");
const uploads = require("./middleware/multer");

router.get("/", student.allStudents);
router.get("/addPage", student.addStudentPage);
router.post("/add", uploads.single("image"), validateStudent.validateCreateStudent, student.addStudent);
router.get("/viewPage/:id", student.viewStudent);
router.get("/editPage/:id", student.editStudentPage);
router.post("/edit/:id", uploads.single("image"), validateStudent.validateUpdateStudent, student.editStudent);
router.delete("/delete/:id", student.deleteStudent);

router.use((req, res) => {
  const error = new Error("Page Not Found");
  error.status = 404;

  res.render("error", { error: error});
});

// error handler
router.use((err, req, res, next) => {
  err.status = err.status || 500;
  err.message || "Something went wrong";
  res.render("error", { error: err });
});


module.exports = router;