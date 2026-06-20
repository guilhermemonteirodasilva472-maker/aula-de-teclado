let linkPerfil = document.getElementById('link-perfil');
let navPerfil = document.getElementById('nav-perfil');
let perfilDados = document.getElementById('link-perfil-dados');

linkPerfil.addEventListener('mouseover', ()=> {
    navPerfil.style.display = 'block';
});

// document.addEventListener('keydown', (e) => {
//     if(e.code == "Digit1"){
//         navPerfil.style.display = 'block';
//     }
//     else if(e.key == "Escape"){
// //        console.log("Escape");
//         navPerfil.style.display = 'none';
//     }
// })

let linkPerfilDados = document.getElementById('link-perfil-dados');

document.addEventListener('keydown', (e) => {
    if(navPerfil.style.display == 'block'){
        if(e.code == "Digit1"){
            linkPerfilDados.click()
        }
    }
    else if(e.code == "Digit1"){
        navPerfil.style.display = 'block'
    }
})
