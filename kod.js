let name= document.querySelector('h1')
name.innerText = 'Ankademin Café'

//document.querySelector('h1').innerText= 'Ankademin Café'


let slogg= document.querySelector('h2')
slogg.innerText= 'Stockholms no.1 coding café!'

//slogan.innerText= 'Stockholms no.1 coding café!'
//fast gör nt det för att de forvirra andra, funkar bara för #id
//document.getelementById('slogan')

document.body.style.background='lightpink'

let priser= document.querySelectorAll('.pris')
for (let x=0; x<priser.length; x++){
  priser[x].innerText='19kr'
}

// priser.forEach(pris=> pris.innerText= '19kr')

let frukost= document.querySelector('.produkt:nth-of-type(3) .pris')
frukost.innerText='15kr'
//priser[2].innerText ='10kr'


let kebab= document.querySelector('.produkt:nth-of-type(4)')
kebab.innerText='Kebab -'

let kebabSpan= document.createElement('span.pris')
kebabSpan.innerText='17kr'
//kebabSpan.className='pris'
//classList.add/remove('pris) -- som är bra att ha för att inte 
// mutera nubvarande klasser
//kebabSpan.setAttribute('class', 'pris')
kebab.append(kebabSpan)
kebab.innerHTML= `Kebab - <span class='pris'>10kr</span>`


let myH3= document.createElement('h3');
myH3.innerText='Öppettider: Alla dagar kl 18-21'
website.append(myH3)

let pi= document.createElement('p');
pi.innerText='Till Ankademin Café är alla välkomna att sitta och koda och ta en mysig fika!'
website.append(pi)

let pier= document.querySelectorAll('p')
for (let i=0; i<pier.length; i++){
  pier[i].style.color='darkgreen'
}


