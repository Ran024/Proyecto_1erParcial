/**
 * Filtra las tarjetas de mascotas según la especie seleccionada
  @param {string} especie 
 */
function filtrarMascotas(especie) {
    
    const tarjetas = document.querySelectorAll('.tarjeta-mascota');
    
    
    const botones = document.querySelectorAll('.btn-filter');

    
    botones.forEach(boton => {

        boton.classList.remove('active');
        
        if (especie === 'todos' && boton.textContent.includes('Todos')) {
            boton.classList.add('active');
        } else if (especie === 'perro' && boton.textContent.includes('Perritos')) {
            boton.classList.add('active');
        } else if (especie === 'gato' && boton.textContent.includes('Gatitos')) {
            boton.classList.add('active');
        }
    });

    tarjetas.forEach(tarjeta => {
        const especieMascota = tarjeta.getAttribute('data-especie');

        if (especie === 'todos' || especieMascota === especie) {

            tarjeta.style.display = 'block';
            setTimeout(() => {
                tarjeta.style.opacity = '1';
                tarjeta.style.transform = 'scale(1)';
            }, 10);
        } else {
            
            tarjeta.style.opacity = '0';
            tarjeta.style.transform = 'scale(0.95)';
            tarjeta.style.transition = 'all 0.3s ease';
            
            setTimeout(() => {
                tarjeta.style.display = 'none';
            }, 300);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.getElementById('adoption-form');
    

    if (formulario) {
        formulario.addEventListener('submit', function(evento) {

            evento.preventDefault();
            
            limpiarErrores();
            

            const nombre = document.getElementById('nombre').value.trim();
            const correo = document.getElementById('correo').value.trim();
            const interes = document.getElementById('interes').value;
            const mensaje = document.getElementById('mensaje').value.trim();
            
            let formularioValido = true;

  
            if (nombre === '') {
                mostrarError('nombre', 'Por favor, ingresa tu nombre completo.');
                formularioValido = false;
            } else if (nombre.length < 3) {
                mostrarError('nombre', 'El nombre debe tener al menos 3 caracteres.');
                formularioValido = false;
            }

            const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (correo === '') {
                mostrarError('correo', 'El correo electrónico es obligatorio.');
                formularioValido = false;
            } else if (!regexCorreo.test(correo)) {
                mostrarError('correo', 'El formato del correo electrónico no es válido.');
                formularioValido = false;
            }

            if (interes === '') {
                mostrarError('interes', 'Debes seleccionar una opción de la lista.');
                formularioValido = false;
            }

            if (mensaje === '') {
                mostrarError('mensaje', 'Cuéntanos un poquito por qué quieres adoptar.');
                formularioValido = false;
            } else if (mensaje.length < 15) {
                mostrarError('mensaje', 'Por favor, explícanos un poco más (mínimo 15 caracteres).');
                formularioValido = false;
            }

            if (formularioValido) {
                
                const errorSummary = document.getElementById('error-summary');
                errorSummary.style.display = 'block';
                errorSummary.style.backgroundColor = '#E2F0D9'; 
                errorSummary.style.color = '#385723';          
                errorSummary.style.borderLeft = '5px solid #70AD47';
                errorSummary.innerHTML = `<strong>¡Muchas gracias, ${nombre}!</strong> Su solicitud de adopción ha sido enviada con éxito. Revisaremos sus datos y nos contactaremos pronto. 🐾`;
                
                formulario.reset();
            } else {

                const errorSummary = document.getElementById('error-summary');
                errorSummary.style.display = 'block';
                errorSummary.style.backgroundColor = '#F2DEDE';
                errorSummary.style.color = '#A94442';
                errorSummary.style.borderLeft = '5px solid #D9534F';
                errorSummary.innerHTML = '<strong>Atención:</strong> Por favor, corrige los campos marcados en rojo antes de enviar tu solicitud.';
            }
        });
    }
});


function mostrarError(idCampo, mensaje) {
    const input = document.getElementById(idCampo);
    const contenedorError = document.getElementById(`error-${idCampo}`);
    
    if (contenedorError && input) {
        contenedorError.textContent = mensaje;
        input.style.borderColor = '#D9534F'; 
    }
}

function limpiarErrores() {
    const errorSummary = document.getElementById('error-summary');
    if (errorSummary) {
        errorSummary.style.display = 'none';
    }
    
    const mensajesError = document.querySelectorAll('.error-message');
    mensajesError.forEach(msg => msg.textContent = '');
    
    const inputs = document.querySelectorAll('.input-group input, .input-group select, .input-group textarea');
    inputs.forEach(input => input.style.borderColor = 'var(--color-secundario)');
}