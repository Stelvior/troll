const abrir = document.querySelector('#abrir')
const hiden = document.querySelector('#hiden')

abrir.addEventListener("click", () => {
    const nome = prompt("Olá, qual é o seu nome?")

    //tay g
    if(nome == "tay g" || nome == "Tay G" || nome == "tay" || nome == "Tay" || nome == "tayg" || nome == "Tayg") {
       alert("Ehhhhhh cassul tayg estava, tudo bem néh...\nEspero que gostes mano")

       abrir.style.display = 'none';
       hiden.style.display = 'flex';
   }else{
       let conf = confirm(`o sistema não reconheceu seu nome.\nmas podemos continuar neh ${nome}?`)
       if(conf){
            abrir.style.display = 'none';
            hiden.style.display = 'block';
        }else{
            abrir.style.display = 'flex';
            
        }
   }
})