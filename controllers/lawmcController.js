const express = require("express");
const { ToDo } = require("../models/lawmc");
const app = express ();

app.use(express.json());
// после того, как mongoose подключен, можем исплоьзовать модели по всему проекту, без повторного подключения

const getToDos = async(req, res) => {
    try{
        // хорошо бы еще для памяти приложки указывать lean, означающий, что ты не хочешь модифицировать ответ
        const todos = await ToDo.find({}).lean();
        res.send(todos);
    }
    catch(err){
        console.log(err);
        res.sendStatus(500);
    }  
};

const getId = async(req, res) => {
    try{
        const id = req.params.id;
        const todo = await ToDo.findOne({_id: id});
        if(todo) res.send(todo);
        else res.sendStatus(404);
    }
    catch(err){
        console.log(err);
        res.sendStatus(500);
    }
};
      
const postToDo = async(req, res)=> {
    console.log(req)
    if(!req.body) return res.sendStatus(400);
          
    // можно вот так. называется деструктуризация
    const {titles, descriptions, contactss} = req.body
    console.log(req.body, name)

    const todo = {titles, descriptions, contactss};
          
    try{
        await ToDo.insertOne(todo);
        res.send(todo);
    }
    catch(err){
        console.log(err);
        res.sendStatus(500);
    }
};
       
const deleteToDo = async(req, res)=> {
    try{
        const id = req.params.id;
        const todo = await ToDo.findOneAndDelete({_id: id});
        if(todo) res.send(todo);
        else res.sendStatus(404);
    }
    catch(err){
        console.log(err);
        res.sendStatus(500);
    }
};
      
const modifyToDo = async(req, res)=>{
    if(!req.body) return res.sendStatus(400);

    const {id, titles, descriptions, contactss} = req.body
    // const userName = req.body.name;
    // const userDay = req.body.day;
    // const userMonth = req.body.month;
    // const userYear = req.body.year;
    // const userHour = req.body.hour;
    // const userMinute = req.body.minute;
          
    try{
        const todo = await ToDo.findOneAndUpdate({_id: id}, { $set: {titles, descriptions, contactss}},
         {returnOriginal: true });
        if(todo) res.send(todo);
        else res.sendStatus(404); 
    }
    catch(err){
        console.log(err);
        res.sendStatus(500);
    }
};

module.exports = { getToDos, getId, postToDo, deleteToDo, modifyToDo }