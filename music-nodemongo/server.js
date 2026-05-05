const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017")
.then(()=>console.log("MongoDb connected"))
.catch(err => console.log(err))


const songSchema = new mongoose.Schema({
    songname : String,
    film : String,
    music_director :String,
    singer:String,
    actor : String,
    actress : String
});

const Song = mongoose.model("Song",songSchema);

app.get("/insert",async(req,res)=>{
    await Song.insertMany([
        { songname: "Tum Hi Ho", film: "Aashiqui 2", music_director: "Mithoon", singer: "Arijit Singh" },
        { songname: "Kesariya", film: "Brahmastra", music_director: "Pritam", singer: "Arijit Singh" },
        { songname: "Kal Ho Na Ho", film: "KHNH", music_director: "Shankar", singer: "Sonu Nigam" },
        { songname: "Malang", film: "Malang", music_director: "Mithoon", singer: "Ved Sharma" },
        { songname: "Zinda", film: "Bhaag Milkha", music_director: "Shankar", singer: "Siddharth" }
    ])

    res.send("Songs inserted successfult");
})

app.get("/songs",async(req,res)=>{
    const songs = await Song.find();
    const count = await Song.countDocuments();
    res.json({songs,count});
})

app.get("/director/:name",async(req,res)=>{
    const name = req.params.name;
    const data = await Song.find({music_director : name});

    res.json(data);
})

app.get("/director/:director/singer/:singer",async(req,res)=>{
    const director = req.params.director;
    const singer = req.params.singer;

    const data = await Song.find({music_director : director , singer : singer});

    res.json(data);
})


app.delete("/delete/:name",async(req,res)=>{
    const name = req.params.name;
    await Song.deleteOne({songname : name});

    res.send("song deleted");
});

app.post("/add",async(req,res)=>{
    const data = req.body;
    console.log(data);
    const song  = new Song(data);
    await song.save();

    res.send("song added");
});

app.get("/film/:film/singer/:singer", async (req, res) => {
    const data = await Song.find({
        film: req.params.film,
        singer: req.params.singer
    });
    res.json(data);
});

app.put("/update/:name",async (req,res)=>{
    await Song.updateOne(
        {songname : req.params.name},
        {$set : {actor : req.body.actor ,  actress : req.body.actress}}
    )

    res.send("updated")
})


app.get("/table", async (req, res) => {
    const songs = await Song.find();

    let html = `
    <h2>Song Table</h2>
    <table border="1">
    <tr>
        <th>Song</th>
        <th>Film</th>
        <th>Director</th>
        <th>Singer</th>
        <th>Actor</th>
        <th>Actress</th>
    </tr>
    `;

    songs.forEach(s => {
        html += `
        <tr>
            <td>${s.songname}</td>
            <td>${s.film}</td>
            <td>${s.music_director}</td>
            <td>${s.singer}</td>
            <td>${s.actor || ""}</td>
            <td>${s.actress || ""}</td>
        </tr>`;
    });

    html += "</table>";
    res.send(html);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});