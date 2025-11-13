const express = require("express");
const { getToDos, getId, deleteToDo, modifyToDo, postToDo} = require("../controllers/lawmcController.js");
const lawmcRouter = express.Router();
 
lawmcRouter.get("/", getToDos);
lawmcRouter.get("/:id", getId);
lawmcRouter.delete("/:id", deleteToDo);
lawmcRouter.put("/", modifyToDo);
lawmcRouter.post("/", postToDo);
 
module.exports = lawmcRouter;