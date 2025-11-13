const mongoose = require("mongoose");
const Schema = mongoose.Schema;
// установка схемы
//схема отвечает за задачу, так что лучше назвать подходяще
const lawmcScheme = new Schema({
    titles: String,
    descriptions: String,
    contactss: String,
    id: String
});

module.exports = mongoose.model("Todo", lawmcScheme, 'Todo');