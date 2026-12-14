const bcryptjs = require('bcryptjs');
const userModel = require('../model/userModel');
const regForm = async (req,resp) => {
    resp.render("register")
}

const register =  async (req,resp) => {
    try {
        const {uname,email, password} = req.body
        const hashPassword = await bcryptjs.hash(password,10)
        await userModel.create({uname,email,password:hashPassword})
        resp.redirect("/login")
    } catch (error) {
        console.log(error);
    }
}

const loginForm = async (req,resp) => {
    resp.render("login")
}

const login = async (req,resp) => {
    try {
        const {uname, password} = req.body
        const user = await userModel.findOne({uname})
        if (user && await bcryptjs.compare(password, user.password)) {
            req.session.uname = req.body.uname
            resp.redirect("/dashboard")
        } else {
            resp.redirect("/login")
        }
    } catch (error) {
        console.log(error);
    }
}

const dashboard = async (req,resp) => {
    try {
        if (req.session.uname) {
            resp.render("dashboard",{uname:req.session.uname})
        } else {
            resp.redirect("/login")
        }
    } catch (error) {
        console.log(error);
    }
}

const logout = async (req,resp) => {
    req.session.destroy(()=>{
        resp.redirect("/login")
    })
}

module.exports = {regForm, register, loginForm, login, dashboard, logout}