const mongoose = require("mongoose");

    
const url = "mongodb://127.0.0.1:27027/lawdb";


async function connect() {
    try {
        // Подключаемся к серверу
        await mongoose.connect(url);
        console.log("mongodb connected on", url);
    }catch(err) {
        console.log("Возникла ошибка");
        console.log(err);
    }
}
module.exports = connect