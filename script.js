document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('checkbox');
    const body = document.body;

    // Appliquer le thème sauvegardé au chargement
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.add(savedTheme);
        themeToggle.checked = savedTheme === 'light-mode';
    } else {
        // Thème par défaut : mode clair
        body.classList.add('light-mode');
        themeToggle.checked = true;
    }

    // Gérer le changement de thème
    themeToggle.addEventListener('change', function() {
        if (this.checked) {
            body.classList.replace('dark-mode', 'light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.replace('light-mode', 'dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });

    // Animations au défilement avec Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('hidden');
                observer.unobserve(entry.target); // Pour ne pas répéter l'animation
            }
        });
    }, {
        threshold: 0.1 // L'animation se déclenche quand 10% de l'élément est visible
    });

    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.add('hidden'); // Cacher les cartes par défaut
        observer.observe(card);
    });

    // Gestion de la modale pour les projets
    const modal = document.getElementById('project-modal');
    const closeButton = document.querySelector('.close-button');
    const projectButtons = document.querySelectorAll('.project-link');

    projectButtons.forEach(button => {
        button.addEventListener('click', () => {
            const title = button.getAttribute('data-title');
            const desc = button.getAttribute('data-desc');
            const tech = button.getAttribute('data-tech');

            document.getElementById('modal-title').textContent = title;
            document.getElementById('modal-desc').textContent = desc;
            document.getElementById('modal-tech').textContent = tech;
            
            modal.style.display = 'block';
        });
    });

    // Fermer la modale
    const closeModal = () => {
        modal.style.display = 'none';
    };

    closeButton.addEventListener('click', closeModal);

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            closeModal();
        }
    });
});

