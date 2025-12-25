const studentModel = require("../model/student_model");
const {validationResult} = require("express-validator");
const path = require("path");
const fs = require("fs");
const createError = require("../middleware/error"); 


const allStudents = async (req, res, next) => {
    try {
        const students = await studentModel.find();
        res.render("index", { students });
    } catch (error) {
        next(error);
    }
}; 

const addStudentPage = async (req, res, next) => {
    try {
        res.render("create", {errors:0});
    } catch (error) {
        next(error);
    }
}; 

const addStudent = async (req, res, next) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render("create", { errors: errors.array() });
        }
        const { firstname, lastname, phone, email, password } = req.body;
        const student = new studentModel({
            firstname,
            lastname,
            phone,
            email,
            password,
            image: req.file.filename
        });
        await student.save();
        return res.redirect("/");
    } catch (error) {
         next(error);
    }
};

const viewStudent= async (req, res, next) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return next(createError('Student Not Found', 404));
        }
        res.render("view", { student });
    } catch (error) {
         next(error);
    }
}; 

const editStudentPage= async (req, res, next) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return next(createError('Student Not Found', 404));
        }
        res.render("update", { student, errors: 0 });
    } catch (error) {
         next(error);
    }
}; 

const editStudent = async (req, res, next) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return next(createError('Student Not Found', 404));
        }
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render("update", { student, errors: errors.array() });
        }

        const { firstname, lastname, phone, email, password } = req.body;
        student.firstname = firstname;
        student.lastname = lastname;
        student.phone = phone;
        student.email = email;
        student.password = password || student.password;
        if(req.file){
            fs.unlinkSync(path.join(__dirname, "../public/uploads/", student.image));
            student.image = req.file.filename;
        }
        await student.save();    
        return res.redirect("/");
    } catch (error) {
         next(error);
    }
};

const deleteStudent = async (req, res, next) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if(!student){
            return next(createError('Student Not Found', 404));
        }
        fs.unlinkSync(path.join(__dirname, "../public/uploads/", student.image));
        await student.deleteOne();
        res.json({success:true});
    } catch (error) {
         next(error);
    }
};



module.exports = { 
    allStudents,
    addStudentPage, 
    addStudent,
    viewStudent,
    editStudentPage,
    editStudent,
    deleteStudent
};