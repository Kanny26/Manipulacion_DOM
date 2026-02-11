console.log(document);

//orden 
//importaciones 
//constantes y variables
//funciones o metodos
//eventos
const parrafo = document.querySelector('p');
const byclass = document.querySelector('.parrafo'); 
const nodo = document.querySelectorAll('p');
const documento = document.querySelector('#documento' );
const curso = document.createElement('p');
const body = document.querySelector('body'); 
const formulario = document.querySelector('form');
const nombre = document.querySelector('#nombre');
const input = document.querySelector('input');
const cuerpo = document.querySelector('#cuerpo');
//elementos por selector
console.log(parrafo);
parrafo.textContent = 'stephany';

//elementos por clase
console.log(byclass);
byclass.textContent = 'moreno';

//elementos por nodos
console.log(nodo);

for (let i = 0; i < nodo.length; i++) {
    console.log(nodo[i]);
};

//elemtos por id
documento.textContent = '123467890';

//agregar elementos al html
// curso.textContent = 'ADSO 2994281'; 
body.appendChild(curso);

//agregar eventos
documento.addEventListener('click', () => {
    body.classList.toggle('bg')
})


