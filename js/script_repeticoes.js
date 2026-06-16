console.log('teste')
//PEGANDO ELEMENTOS DO DOM
const divFOR = document.querySelector('div-for')
//ESTRUTURA DE REPETIÇOES
for( i = 0; i <0; i++){
    console.log(i)
    divFOR.innerHTML += `${i} <hr>`
}

//CONTADOR E ACUMULADOR
const inputNum1 =document.querySelector('#num1')
const btnNum1 =document.querySelector('#btn-num1')
const divResult =document.querySelector('#result-cont-acum')    

 let cont= 0, contPar = 0, contImpar = 0
 let acum= 0.0

 btnNum1.addEventListener('click',(evt)=>{
  let numDigitado = Number(inputNum1.value)
  
  //DECLARAÇAO DE CONTADOR 
  cont = cont +10
  cont ++
  
  //DECLARAÇAP DE ACUMULADOR
  acum += numDigitado
  acum += numDigitado

  // SELEÇÃO DE PAR OU ÍMPAR
  if (numDigitado % 2 == 0) {
    contPar++
} else {
    contImpar++
}


  divResult.innerHTML = `Total de número digitado ${cont} <br>
  A soma dos números digitado ${acum} <br>
  Total de número Par digitado: ${contPar} <br>
  Total de número impar digitado: ${contImpar} <br>`

  inputNum1.value = ""

 })

 //REPETICAO COM WHILE
 const inputFrase = document.querySelector('#msg')
 const inputNumRepeticao = document.querySelector('#numRepeticao')
 const btnExibir = document.querySelector('#btn-exibir')
 const divResultFrase = document.querySelector('#result-frase')

 let contFrase = 0
 let totalRepeticao = 0

 btnExibir.addEventListener('click',(evt)=>{
    totalRepeticao = Number(inputNumRepeticao.value)
   
    
  
    while(totalRepeticao > contFrase){
      divResultFrase.innerHTML += `${contFrase + 1} - ${inputFrase.value} <br>`
      contFrase++
    }
  })
 

  //COELCAO DE DADOS - ARRAY 
  transporte = ['Bicicleta', 'Carro' , 'Moto' , 'Onibus', 'Avião' ,'Tototo']

  for (i = 0; i < transporte.length; i++){
   console.log(transporte[i])

  }

  //FOR IN 
  const divForin = document.querySelector('#div-forin')

  for(let pos in transporte){
  //console.log(transporte[pos])
 divForin.innerHTML += `${transporte[pos]} <br>`

  }

  //FOR OF
  const divForOf = document.querySelector('#div-forof')

  for(let elem of transporte){

      divForOf.innerHTML += `${elem} <br> `
 
    }
//COLEÇAO DE PESSOAS - ARRAY DE OBJETO
const pessoas = [
{nome: "Maria", idade: 18,  renda: "15000" },
{nome: "Josephina", idade: 23, renda: 1800},
{nome: "chicó", idade: 32, renda: 1.50},
{nome: "Joao grillo", idade: 34, renda: "2.20"}
]


console.log('---------LISTA DO FOR IN----------')
for(let indicieObjPessoa in pessoas){
 console.log(pessoas[indiceObjPessoa].nome , pessoas[indicieObjPessoa], pessoas[indicieObjPessoa].renda)

}

console.log('--------LISTA DO FOR OFF---------')
for(let pessoa of pessoas){
 console.log(pessoa.nome. pessoa.idade, pessoa.renda)

}

//FOREACH
const divForeach = document.querySelector("#div-foreach")