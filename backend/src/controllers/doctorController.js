const Doctor = require('../models/Doctor')

const upsertDoctorProfile = async(req,res)=>{
    try{
        const doctor = await Doctor.findOneAndUpdate(
            {user: req.user.id},
            {...req.body,user:req.user.id},
            {
                upsert:true,
                new:true
            }
        );
        res.status(201).json({doctor});
    }catch(err){
        console.error("Error in updating doctor details",err);
        res.status(500).json({error: "Internal server error"})
    }
}

module.exports = {upsertDoctorProfile}