const express = require("express")
const api = express()
const {mongoClient, MongoClient} = require("mongodb")
const dotenv = require("dotenv")
dotenv.config()
const url = process.env.DATABASE_URL
const ObjectId = require("mongodb").ObjectId
const client = new MongoClient(url)
let collection
api.use(express.static('public'));

api.set("view engine","ejs")
api.use(express.urlencoded({ extended: true }))
api.get("/index",(req,res)=>{
    res.render("index.ejs")
})

//cadastrar um novo usuario

api.post("/show", async (req, res)=>{
    await collection.insertOne({
        nomeCompleto:req.body.nomeCompleto,
        email:req.body.email,
        cpf:req.body.cpf,
        senha:req.body.senha
    })
    res.redirect("/show")
})

api.get("/show", async (req, res)=>{
    const cadastro = await collection.find().toArray()
    // visualizar o registro no Show.ejs
    res.render("show.ejs", {cadastro})
})

api.post("/edit/:id", async (req, res)=>{  //function do servidor
    await collection.updateOne({_id: new ObjectId(req.params.id)},  // Banco de dados
    {$set:{
        nomeCompleto:req.body.nomeCompleto, 
        email:req.body.email,
        cpf:req.body.cpf,
        senha:req.body.senha}})
    res.redirect("/show")
})
// Conecta ao banco e so depois sobe o servidor
async function iniciar() {
   await client.connect()
   const db = client.db("Extracurricular")
   collection = db.collection("usuarios")
   console.log("Conectado ao MongoDB")


   const porta = process.env.PORT || 3000
   api.listen(porta, function () {
       console.log("meu servidor esta na porta " + porta)
   })
}


iniciar().catch(function(erro){
    console.log("Erro ao iniciar a aplicação: " + erro)
})

// Visualizar o editar

api.get("/edit/:id", async (req, res)=>{
    const registro = await collection.find({_id: new ObjectId(req.params.id)}).toArray()
    res.render("edit.ejs", {cadastro: registro})
})


//deletar um registro

api.get("/delete/:id", async (req, res)=>{
    await collection.deleteOne({_id: new ObjectId(req.params.id)})
    res.redirect("/show")
})

 // Exibir página de login
api.get("/login", (req, res) => {
    res.render("login.ejs");
});

api.post("/login", async (req, res) => {
    const registro = await collection.findOne({
        email: req.body.email
    });

// Verificar se o usuário existe
if (!registro) {
    return res.redirect("/login");
}

// Verificar senha
if (registro.senha !== req.body.senha) {
    return res.redirect("/login");
}
res.redirect("/search");
});


// Página de pesquisa
api.get("/search", (req, res) => {
    res.render("search.ejs");
});

// Pesquisa no Google
api.get("/pesquisar", (req, res) => {
    const query = req.query.query;

    const urlGoogle = "https://www.google.com/search?q="
        + encodeURIComponent(query);

    res.redirect(urlGoogle);
});

