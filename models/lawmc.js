const mongoose = require("mongoose");
const Schema = mongoose.Schema;
// установка схемы
//схема отвечает за задачу, так что лучше назвать подходяще
const toDoScheme = new Schema({
    titles: String,
    descriptions: String,
    contactss: String,
    id: String
});

const ToDo = mongoose.model("Todo", toDoScheme, 'Todo');
module.exports = { ToDo }