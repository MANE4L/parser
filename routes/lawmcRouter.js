const express = require("express");
const lawmcController = require("../controllers/lawmcController.js");
const lawmcRouter = express.Router();
 
lawmcRouter.get("/", lawmcController.getTodos);
lawmcRouter.get("/:id", lawmcController.getId);
lawmcRouter.delete("/:id", lawmcController.deleteTodo);
lawmcRouter.put("/", lawmcController.modifyTodo);
lawmcRouter.post("/", lawmcController.postTodo);
 
module.exports = lawmcRouter;