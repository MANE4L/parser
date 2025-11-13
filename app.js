const axios = require('axios');
const cheerio = require('cheerio');
const connect = require("./mongodb.js");
const express = require("express");
const homeRouter = require("./routes/homeRouter.js");
const lawmcRouter = require("./routes/lawmcRouter.js");
const titles = [];
const descriptions = [];
const contactss = [];
const lawmc = [];
const { ToDo } = require('./models/lawmc.js');

const app = express();
app.use("/api/lawmc", lawmcRouter);
app.use("/about", homeRouter);
app.use(express.static("public"));



//global.titles = [];
//global.descriptions = [];

const gusi = async() =>{ 
  const url = 'https://mc-law.ru/tseny/';
  try{
    const {data}= await axios.get(url);
    const $ = cheerio.load(data);
   
    $('.spollers__item').each((index,element) =>{
      const title = $(element).children('.spollers__title').text();
      titles.push(title)
     // for (let i = 0; i < titles.length; i++){
      // await ToDo.titles.insertOne(titles[i])
      //}
      
      //ToDo.titles = titles.forEach(element);
      //ToDo.titles = title
    // console.log(titles)
    })
    
    
    
    $('.table-spollers__row').each((index,element) =>{
      const description = $(element).children('.table-spollers__coll').text();
      if (index == 2) return
      descriptions.push(description) 
    })
    $('.contacts__item').each((index,element) =>{
      const contacts = $(element).children('.item-contacts__item').text();
     // if (index == 2) return;
      // contacts.push(contacts)
      contactss.push(contacts)
    })
   console.log('GOYDA');
  }
  catch(err){
    console.error('BEDA', err.message)
  }
  
}



const gangbang = async()=>{
  try {
     await connect()
     app.listen(2000);
     console.log("Сервер слушает 2000 порт");
    
    // ToDo.titles = titles
    // lawmc.descriptions = descriptions
    // lawmc.contactss = contactss
    // titles
    // for (let i = 0; i < titles.length; i++){
    //   await ToDo.titles.insertOne(titles[i])
    // }

    // await ToDo.save();

    await ToDo.insertOne({
      titles: titles.join(''),
      descriptions: descriptions.join(''),
      contactss: contactss.join('')
    })





   //  const db = mongoClient.db("lawdb");
    // const collectiontitles = db.collection("titles");
    // await collectiontitles.insertMany(titles);
    // const collectiondescriptions = db.collection("descriptions");
    // await collectiondescriptions.insertMany(descriptions);     
     //const collectioncontactss = db.collection("contactss");
    // await collectioncontactss.insertMany(contactss);
 }catch(err) {
     return console.log(err);
 } 
}


(async () => {
  await gusi()

  await gangbang();
})()


