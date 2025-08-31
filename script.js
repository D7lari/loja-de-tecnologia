
const prevButton = document.getElementById('prev')   
const nextButton = document.getElementById('next')   
const items = document.querySelectorAll('.item')     
const dots = document.querySelectorAll('.dot')       
const numberindicators = document.querySelector('.numbers') 
const list = document.querySelector('.list')         


let active = 0;              
const total = items.length;  
let timer;                   

// atualiza o slide
function update(direction) {
    // Remove "ativo" do item e do dot atual
    document.querySelector('.item.active').classList.remove('active')
    document.querySelector('.dot.active').classList.remove('active')

    // Verifica a direção e atualiza o índice
    if (direction > 0) {
        active = active + 1
        if (active === total) {  // Quando passa do último, volta para o início
            active = 0
        }
    } 
    else if (direction < 0) {
        active = active - 1
        if (active < 0) {        // Quando for menor que 0, vai para o último
            active = total - 1
        }
    }

    // Adiciona "ativo" no novo item e no novo dot
    items[active].classList.add('active')
    dots[active].classList.add('active')

    // atualiza o número do indicador 
    numberindicators.textContent = String(active + 1).padStart(2, '0')
}

clearInterval(timer)
timer = setInterval(() => {
    update(1)  //Para avançar a cada 5s
}, 5000)


prevButton.addEventListener('click', () => {
    update(-1)   // volta um item
})

nextButton.addEventListener('click', () => {
    update(1)    // Avança um item
})
