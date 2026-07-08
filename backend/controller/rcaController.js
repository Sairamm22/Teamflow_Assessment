const RCA=require("../models/rcaModel");

exports.createRCA=(req,res)=>{

    RCA.createRCA(req.body,(err)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.status(201).json({

            message:"RCA Created Successfully"

        });

    });

};

exports.getAll=(req,res)=>{

    RCA.getAll((err,result)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};

exports.getByTask=(req,res)=>{

    RCA.getByTask(req.params.taskId,(err,result)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};

exports.update=(req,res)=>{

    RCA.update(req.params.id,req.body,(err)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"RCA Updated Successfully"

        });

    });

};

exports.delete=(req,res)=>{

    RCA.delete(req.params.id,(err)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"RCA Deleted Successfully"

        });

    });

};