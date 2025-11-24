let materias = [];
let estudiantes = [];

document.addEventListener('DOMContentLoaded', function() {
    cargarMaterias();
    cargarEstudiantes();
    configurarNavegacion();
    configurarFormulario();
});

function configurarNavegacion() {
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            mostrarVista(this.getAttribute('data-view'));
        });
    });
}

function mostrarVista(viewName) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
    document.getElementById(`${viewName}-view`).classList.add('active');
    const navLink = document.querySelector(`nav a[data-view="${viewName}"]`);
    if(navLink) navLink.classList.add('active');
}


async function cargarMaterias() {
    try {
        const res = await fetch('index.php?endpoint=materias');
        const result = await res.json();
        materias = result.data || [];
        llenarSelectMaterias();
    } catch(e) {
        mostrarError(document.getElementById('error-registrar'), 'Error al cargar materias');
    }
}

function llenarSelectMaterias() {
    const select = document.getElementById('materia-select');
    if (!select) return;
    select.innerHTML = '<option value="">-- Seleccionar materia --</option>' +
        (materias.map(m => `<option value="${m.id}">${m.nombre}</option>`).join('') || '<option value="">No hay materias disponibles</option>');
}

async function cargarEstudiantes() {
    try {
        const res = await fetch('index.php?endpoint=estudiantes');
        const result = await res.json();
        estudiantes = result.data || [];
        llenarSelectEstudiantes();
        renderEstudiantesHome();
    } catch(e) {
        mostrarError(document.getElementById('error-home'), 'Error al cargar estudiantes');
    }
}

function llenarSelectEstudiantes() {
    const select = document.getElementById('estudiante-select');
    if (!select) return;
    select.innerHTML = '<option value="">-- Seleccionar estudiante --</option>' +
        (estudiantes.map(e => `<option value="${e.id}">${e.nombre}</option>`).join('') || '<option value="">No hay estudiantes</option>');
}

function renderEstudiantesHome() {
    const container = document.getElementById('estudiantes-container');
    container.innerHTML = '';
    if (!estudiantes.length) {
        container.innerHTML = '<p>No hay estudiantes registrados</p>';
        return;
    }
    estudiantes.forEach(est => {
        const div = document.createElement('div');
        div.className = 'card estudiante-card';
        div.innerHTML = `<span>${est.nombre}</span>
            <button onclick="verNotas(${est.id})">Ver Notas</button>`;
        container.appendChild(div);
    });
}

function configurarFormulario() {
    const form = document.getElementById('nota-form');
    if (!form) return;
    form.addEventListener('submit', e => {
        e.preventDefault();
        registrarNota();
    });

    const notaInput = document.getElementById('nota-input');
    if (notaInput) {
        notaInput.addEventListener('input', function() {
            const value = parseFloat(this.value);
            this.setCustomValidity((value < 0 || value > 100) ? 'La nota debe estar entre 0 y 100' : '');
        });
    }
}

async function registrarNota() {
    const form = document.getElementById('nota-form');
    const errorDiv = document.getElementById('error-registrar');
    const successDiv = document.getElementById('success-registrar');
    const estudianteId = document.getElementById('estudiante-select').value;
    const materiaId = document.getElementById('materia-select').value;
    const nota = parseFloat(document.getElementById('nota-input').value);

    if (!estudianteId || !materiaId || isNaN(nota) || nota < 0 || nota > 100) {
        mostrarError(errorDiv, 'Todos los campos son obligatorios y la nota debe ser 0-100');
        return;
    }

    try {
        ocultarError(errorDiv);
        ocultarSuccess(successDiv);
        const res = await fetch('index.php?endpoint=notas', {
            method: 'POST',
            headers: {'Content-Type':'application/json'},
            body: JSON.stringify({ estudiante_id: parseInt(estudianteId), materia_id: parseInt(materiaId), nota })
        });
        const result = await res.json();
        if (!result.success) throw new Error(result.error || 'Error al registrar');
        mostrarSuccess(successDiv, result.message || 'Nota registrada correctamente');
        form.reset();
    } catch(e) {
        mostrarError(errorDiv, e.message);
    }
}

async function verNotas(estudianteId) {
    const container = document.getElementById('notas-content');
    const errorDiv = document.getElementById('error-notas');
    try {
        mostrarLoading(container);
        const res = await fetch(`index.php?notas_estudiante=${estudianteId}`);
        const result = await res.json();
        if (!result.success) throw new Error(result.error || 'Error al cargar notas');
        renderizarNotas(result.data, container);
        mostrarVista('notas');
    } catch(e) {
        mostrarError(errorDiv, e.message);
    }
}

function renderizarNotas(data, container) {
    const { estudiante, notas, promedio } = data;
    if (!notas.length) {
        container.innerHTML = `<div class="card"><h3>${estudiante.nombre}</h3><p style="text-align:center">No hay notas</p></div>`;
        return;
    }
    container.innerHTML = `
        <div class="card">
            <h3>${estudiante.nombre}</h3>
            <table>
                <thead><tr><th>Materia</th><th>Nota</th></tr></thead>
                <tbody>
                    ${notas.map(n => `<tr><td>${n.materia_nombre}</td><td>${n.nota}</td></tr>`).join('')}
                </tbody>
            </table>
            <div>Promedio: <strong>${promedio}</strong></div>
        </div>
    `;
}

function mostrarLoading(container) {
    container.innerHTML = '<p>Cargando...</p>';
}

function mostrarError(div, mensaje) { div.textContent = mensaje; div.className = 'alert error'; }
function mostrarSuccess(div, mensaje) { div.textContent = mensaje; div.className = 'alert success'; }
function ocultarError(div) { div.className = 'alert'; }
function ocultarSuccess(div) { div.className = 'alert'; }
