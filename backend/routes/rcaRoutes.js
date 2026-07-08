const express=require("express");

const router=express.Router();

const rcaController=require("../controller/rcaController");

router.post("/",rcaController.createRCA);

router.get("/",rcaController.getAll);

router.get("/:taskId",rcaController.getByTask);

router.put("/:id",rcaController.update);

router.delete("/:id",rcaController.delete);

module.exports=router;