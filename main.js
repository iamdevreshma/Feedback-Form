let input = document.querySelector("input")
let select =document.querySelector("select")
let textarea = document.querySelector("textarea")
let button = document.querySelector("button")
let form = document.querySelector("form")
let formGroup = document.querySelector('.formGroup')

const saveTodo = (e) =>{
 e.preventDefault()
    // console.log(input.value , textarea.value , select.value);

let parentCard = document.createElement('div')     
let card = document.createElement('div')
let h1 = document.createElement('h1')
let p = document.createElement('p')
let button = document.createElement('button')
let icon = document.createElement('i')


parentCard.className = 'p-4'
card.className = 'relative border border-gray-300 shadow-md p-6'
h1.className = 'text-xl  font-bold font-serif italic'
p.className = 'text-md text-gray-500 italic my-2'
button.className = 'absolute top-3 right-4 cursor-pointer hover:bg-red-700 bg-red-500 p-2 rounded-md text-white'
icon.className="fa-solid fa-trash"


h1.innerText = input.value
p.innerText =  textarea.value


card.appendChild(h1)
card.appendChild(p)
card.appendChild(button)
button.appendChild(icon)

parentCard.appendChild(card)
formGroup.appendChild(parentCard)
 form.reset()
}

form.addEventListener("submit" ,saveTodo)

const formremove = (e) =>{
   if(e.target.className.includes("fa-trash")){
    formGroup.removeChild(e.target.parentElement.parentElement)
   }
    
}

formGroup.addEventListener("click" , formremove)