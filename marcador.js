
let p1 = 0
let p2 = 0

let jugadoresEquipo1 = [];
let jugadoresEquipo2 = [];

const m1 = document.getElementById('p1')
const m2 = document.getElementById('p2')

const e1 = document.getElementById('e1')
const e2 = document.getElementById('e2')

const listaJ1 = document.getElementById('j1');
const listaJ2 = document.getElementById('j2');

const enter1 = document.getElementById('enter1');
const enter2 = document.getElementById('enter2');

function actualizarLista(listaDiv, jugadoresArray) {
    let html = '<ul>';
    jugadoresArray.forEach((jugador, index) => {
        html += `
            <li>
                ${jugador}
                <button class="eliminar" data-index="${index}">Eliminar</button>
            </li>
        `;
    });
    html += '</ul>';
    listaDiv.innerHTML = html;

    const botonesEliminar = listaDiv.querySelectorAll('.eliminar');
    botonesEliminar.forEach(boton => {
        boton.addEventListener('click', () => {
            const i = boton.dataset.index;
            jugadoresArray.splice(i, 1);
            actualizarLista(listaDiv, jugadoresArray);
        });
    });
}


document.getElementById('equipos').addEventListener('submit', (e)=>{
    e.preventDefault()

    const nuevo1 = document.getElementById('local').value.trim()
    const nuevo2 = document.getElementById('visitante').value.trim()

    if (nuevo1 !== ''){
        e1.querySelector('.nombre').textContent = nuevo1
        local.value = '';
    }
    if (nuevo2 !== ''){
        e2.querySelector('.nombre').textContent = nuevo2
        visitante.value = '';
    }
})

const botones = document.querySelectorAll('button[data-equipo]')

botones.forEach(boton => {
    boton.addEventListener('click',()=>{
        const eq = boton.dataset.equipo
        const suma = parseInt(boton.dataset.suma)
        const resta = parseInt(boton.dataset.resta)

        if (suma > 0) {
            if (eq === '1') {
                p1 += suma;
                m1.textContent = p1;
            } else if (eq === '2') {
                p2 += suma;
                m2.textContent = p2;
            }
        }

        if (resta > 0) {
            if (eq === '1') {
                p1 -= resta;
                if (p1 < 0) p1 = 0;
                m1.textContent = p1;
            } else if (eq === '2') {
                p2 -= resta;
                if (p2 < 0) p2 = 0;
                m2.textContent = p2;
            }
        }
    });
});


enter1.addEventListener('click', () => {
    const nombre = document.getElementById('jugadores1').value.trim();

    if (nombre === '') return;

    if (jugadoresEquipo1.includes(nombre)) {
        alert('Ese jugador ya está en el equipo');
        return;
    }

    jugadoresEquipo1.push(nombre);
    actualizarLista(listaJ1, jugadoresEquipo1);
    jugadores1.value = '';
});


enter2.addEventListener('click', () => {
    const nombre = document.getElementById('jugadores2').value.trim();

    if (nombre === '') return;

    if (jugadoresEquipo2.includes(nombre)) {
        alert('Ese jugador ya está en el equipo');
        return;
    }

    jugadoresEquipo2.push(nombre);
    actualizarLista(listaJ2, jugadoresEquipo2);
    jugadores2.value = '';
});


document.getElementById('reset').addEventListener('click',()=>{
    p1 = 0
    p2 = 0
    m1.textContent = 0
    m2.textContent = 0
    jugadoresEquipo1 = [];
    jugadoresEquipo2 = [];
    listaJ1.innerHTML = '';
    listaJ2.innerHTML = '';
})