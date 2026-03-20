let dias = document.querySelector('div#dias') 
let titulo = document.querySelector('#titulo')
let anotacao = document.querySelector('#anotacao')
let areaNome = document.querySelector('#areaNome')
let listaDias = document.querySelector('#listaDias')
let hoje = new Date() //pega a data de hj
let dia = hoje.getDate()
let mes = hoje.getMonth()
let sem = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"]
let diasem = hoje.getDay()
let chaveSelecionada = `${dia}-${mes+1}-${hoje.getFullYear()}`
 dias.innerHTML = `Hoje é dia ${dia}/${mes+1} - ${sem[diasem]}`
let anotacaoSalva = localStorage.getItem(chaveSelecionada)

let mensagem = document.querySelector('#mensagem')


if(anotacaoSalva){
    anotacao.value = anotacaoSalva
}

let humor = ""


let nomeSalvo = localStorage.getItem("nome") 
    if(nomeSalvo){
        titulo.innerHTML = `Diário de ${nomeSalvo}`
         areaNome.style.display = "none"
}
    
function mudarHumor(novoHumor){
    humor = novoHumor
    dias.innerHTML = `Hoje é dia ${dia}/${mes+1} - ${sem[diasem]} ${humor}`
   
}
function salvarNome(){
    let nome = document.querySelector('#nome').value 


    localStorage.setItem("nome",nome)

     titulo.innerHTML = `Diário de ${nome}` 
     areaNome.style.display = "none"
}
function salvar(){

    let texto = anotacao.value
    let dados = {
    texto: texto,
    humor: humor
    }


    localStorage.setItem(chaveSelecionada, JSON.stringify(dados))
    mensagem.innerHTML = "✔ Anotação salva!"
     alert("Anotação salva com sucesso!")
}
for(let i = 0; i < 7; i++){

    let data = new Date()

    data.setDate(hoje.getDate() - i)

    let d = data.getDate()
    let m = data.getMonth()+1
    let y = data.getFullYear()

    let chave = `${d}-${m}-${y}`

    let botao = document.createElement("button")

    botao.innerText = `${d}/${m}`

    botao.onclick = function(){
        chaveSelecionada = chave

       let dadosSalvos = localStorage.getItem(chave)

if(dadosSalvos){

    let dados = JSON.parse(dadosSalvos)

    anotacao.value = dados.texto
    dias.innerHTML = `Dia ${d}/${m} ${dados.humor}`

}else{
    anotacao.value = ""
    dias.innerHTML = `Dia ${d}/${m}`
}

    }

    listaDias.appendChild(botao)

}

