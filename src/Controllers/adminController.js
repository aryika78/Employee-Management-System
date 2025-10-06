import adminModel from '../models/admin.js';
import multer from 'multer';

class adminController {

    static home = (req, res) => {
        res.render("index");
    }

    //Registration starts
    static register = (req, res) => {
        res.render("registration");
    }

    static createAdminDocument = async (req, res) => {
        try {
            console.log("REQ BODY:", req.body); // Debug line

            const document = new adminModel({
                name: req.body.name,
                email: req.body.email,
                password: req.body.password,
                profileImage: req.file ? req.file.filename : null
            })

            await document.save();
            // res.send("Admin registered successfully")
            res.redirect('/Login');
        } catch (err) {
            console.log("ERROR CREATING ADMIN:", err);
            res.status(500).send("Error Saving admin");
        }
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
    //Registration ends

    //Login starts 
    static login = (req, res) => {
        res.render("login");
    }

    static checkLogin = async (req, res) => {
        try{
            const { email, password } = req.body
            const result = await adminModel.findOne({ email : email })
            console.log(result);
            if(result != null)
            {
                if(result.password == password)
                {
                    //Storing employeeID in session
                    req.session.adminId = result._id.toString()

                    //res.send(`<h1>Login Successful....${result}</h1>`)
                    // res.cookie("adminId",result._id.toString(),{
                    //     httpOnly: true, //cannot be accessed via JS in browser
                    //     secure : false,
                    //     maxAge : 24 * 60 * 60 * 1000 //1 day
                    // })

                    res.cookie("theme","dark",{
                        httpOnly : false,
                        maxAge : 24 * 60 * 60 * 1000 //1 day
                    })

                    res.cookie("welcomeMessage", `Welcome Mr./Miss, ${result.name}!`,{
                        maxAge : 10 * 1000 //10 seconds
                    })
                    res.redirect('/AdminDashboard')
                }
                else
                {
                     res.send(`<h1>Invalid password</h1>`)
                }
            }
            else
            {
                res.send(`<h1>Invalid email</h1>`)
            }
        }
        catch(err){
            console.log(err);
            res.status(500).send("Error in Login");
        }
    }

    static isLoggedIn = (req, res, next) => {
        if(!req.session.adminId){
            return res.redirect('/login')
        }
        next()
    }

    static logout = (req, res) => {
        res.clearCookie("adminId")
        res.redirect("/login")
    }

    static help = (req, res) => {
        res.render("help");
    }

    static adminDashboard = (req, res) => {
        const theme = req.cookies.theme || 'light'
        const welcomeMsg = req.cookies.welcomeMessage || null

        res.render("adminDashboard",{theme, welcomeMsg})
    }
}

export default adminController;
