import multer from 'multer';
import employeeModel from '../models/employee.js';
import axios from 'axios';

class employeeController {
    //Employee Dashboard starts
    static employeeDashboard = async (req,res) => {
       // res.render('employeeDashboard', {employees: "New Employee"})
       axios.get('http://localhost:3000/api/employees')
       .then(function(response){
        console.log(response.data)
        res.render('employeeDashboard',
            {employees:response.data}
        )
       })
       .catch(function(error){
        console.log(error)
        res.status(500).send('Error fetching Employees')
       })
    }
    static listEmployees = async(req, res) => {
        try{
            if(req.query.id) //finding one record by id
            {
                const id = req.query.id

                employeeModel.findById(id)
                .then(data => {
                    if(!data){
                        res.status(400).send({message : "User not found with id" + id})
                    }
                    else{
                        res.send(data)
                    }
                })
                .catch(err => {
                    res.status(500).send({message : "Error retrieving user with id"})
                })
            }
            else{ // fetching all emp info
            employeeModel.find().then((employees) =>{
                res.send(employees)
            })
            .catch(err => {
                res.status(500).send({
                    message : err.message || "Error occured while retrieving employee info"
                })
            })
        }
    }
    catch(error){
        console.log(error);
    }
}
    //Employee Dashboard ends
    
    //add - employee starts

    static addEmployee = async(req, res) => {
        
        res.render("addEmployee")
    }
    static upload = multer ({
            storage : multer.diskStorage({
                destination : (req, res, cb) => {
                    //cb => callback fn
                    cb(null,"src/statics/uploads")
                },
                filename : (req, file, cb) => {
                    cb(null, Date.now() + "-" + file.originalname)
                }
            })
        }).single("profileImage");

    static createEmployeeDocument = async(req, res)=>{
        try{
            const document = new employeeModel({
                name: req.body.name,
                gender: req.body.gender,
                email: req.body.email,
                password: req.body.password,
                status: req.body.status,
                profileImage: req.file ? req.file.filename : null
            })
            await document.save()
            // console.log('Employee created successfully');
            res.redirect('/AdminDashboard')
        }catch(err){
            console.log(err)
            res.status(500).send('Error creating employee')
        }
    }
    //add - employee ends
    
    //update - employee starts
    static getupdateEmployee = async(req, res) => {
        //console.log("Update employee called with id " + req.query.id)
        try{
            axios
            .get("http://localhost:3000/api/employees",{
                params : {id : req.query.id},
            })
            .then(function(employeedata){
                res.render("updateEmployee",{employee : employeedata.data})
                //updateemployee is name of ejs view
            })
            .catch((err) =>{

                res.send(err)
            })
        } catch(error){
            console.log(error)
        }
        //res.render("updateEmployee")
    }
    //update - employee ends
    
    static updateEmployeeDocument = async(req, res) => {
        try{
            const id = req.params.id
            if(!req.body){
                return res.status(400).send({message : 'Data to update cannot be empty'})
            }

            const profileImage = req.file ? req.file.filename : req.body.imagecheck
            const updatedData = {
                name : req.body.name,
                gender : req.body.gender,
                email : req.body.email,
                password : req.body.password,
                status : req.body.status,
                profileImage : profileImage

            }
            const data = await employeeModel.findByIdAndUpdate(id, updatedData, {useFindAndModify : false})
            if(!data) {
                return res.status(400).send({message : `Cannot Update Employee with ID ${id}. Maybe employee not found!`})
            }
            res.send({message : "Employee Updated successfully..",data})
        }
        catch(error){
            console.error("Update Employee Error: ", error)
            res.status(500).send({message : "Error updating employee information"})
        }
    }
    //delete employee starts
    static deleteEmployeeDocument = async(req, res) => {
        try{
            const id = req.params.id 

            employeeModel
            .findByIdAndDelete(id)
            .then((data) => {
                if (!data){
                    res
                    .status(404)
                    .send({
                        message : `Cannot Delete with id ${id}. Maybe Id is wrong`,
                    })
                }
                else{
                    res.send({
                        message: "Employee deleted successfully"
                    })
                }
            })
        .catch((err) => {
            res.status(500).send ({
                message : "Could not delete employee with id"
            })
        })
        } //end of try
        catch(err){
            console.log(err)
        }
     }
     //delete employee ends
    static help = (req, res) => {
        res.render("help");
    }
   
}

export default employeeController;
