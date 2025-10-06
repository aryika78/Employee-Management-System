import express from 'express'
import adminController from '../Controllers/adminController.js'
import employeeController from '../Controllers/employeeController.js'

const router = express.Router()

router.get('/', adminController.home)
router.get('/Login',adminController.login)
router.post('/Login',adminController.checkLogin)
router.get('/Register',adminController.register)
router.get('/Help',adminController.help)
router.post('/Register',adminController.upload, adminController.createAdminDocument)
router.get('/AdminDashboard',adminController.isLoggedIn, adminController.adminDashboard)
router.get('/logout',adminController.logout)

router.get('/employeeDashboard',employeeController.employeeDashboard)
router.get("/addEmployee",employeeController.addEmployee)
router.post("/api/addEmployee",employeeController.upload, employeeController.createEmployeeDocument)
router.get("/updateEmployee",employeeController.getupdateEmployee)
router.put("/api/employees/:id",employeeController.upload, employeeController.updateEmployeeDocument)
router.get("/api/employees", employeeController.listEmployees)
router.delete("/api/employees/:id", employeeController.deleteEmployeeDocument)
export default router