const express = require('express');
const { regForm, register, loginForm, login, dashboard, logout } = require('../controller/userController');

const router = express.Router()

router.get("/",regForm)

router.post("/reg",register)

router.get("/login",loginForm)

router.post("/login", login)

router.get("/dashboard",dashboard)

router.get("/logout", logout)

module.exports = router