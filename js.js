
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.tab-content');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault(); // Evita que la página salte o recargue

        // 1. Quita la clase activa de todos los botones y secciones
        navItems.forEach(nav => nav.classList.remove('is-active'));
        sections.forEach(sec => sec.classList.remove('active'));

        // 2. Activa el botón tocado
        item.classList.add('is-active');

        // 3. Muestra la sección correspondiente
        const targetId = item.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    })
})
