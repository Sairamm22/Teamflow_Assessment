const Task = require("../models/taskModel");

exports.createTask = (req,res)=>{

    Task.createTask(req.body,(err)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.status(201).json({

            message:"Task Created Successfully"

        });

    });

};

exports.getTasks=(req,res)=>{

    Task.getAllTasks((err,result)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};

exports.getTask=(req,res)=>{

    Task.getTaskById(req.params.id,(err,result)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json(result);

    });

};

exports.updateTask=(req,res)=>{

    Task.updateTask(req.params.id,req.body,(err)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"Task Updated Successfully"

        });

    });

};

exports.deleteTask=(req,res)=>{

    Task.deleteTask(req.params.id,(err)=>{

        if(err){

            return res.status(500).json(err);

        }

        res.json({

            message:"Task Deleted Successfully"

        });

    });

};