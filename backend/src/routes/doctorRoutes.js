const doctorRouter = require('express').Router();
const {upsertDoctorProfile} = require('../controllers/doctorController')
const {protect,restrictTo} = require('../middlewares/authMiddlewares')
doctorRouter.post('/profile',protect,restrictTo('doctor'),upsertDoctorProfile)
module.exports = doctorRouter;