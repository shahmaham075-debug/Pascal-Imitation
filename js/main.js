/* PASCAL IMITATION JEWELLERY - Javascript */

document.addEventListener('DOMContentLoaded', function() {
    // Form Validation Logic
    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();
                showSuccessMessage(form);
            }
            form.classList.add('was-validated');
        }, false);
    });

    function showSuccessMessage(form) {
        // Create a alert for success
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success mt-3';
        alertDiv.role = 'alert';
        alertDiv.innerHTML = 'Submission successful! Thank you.';
        
        form.parentElement.appendChild(alertDiv);
        form.reset();
        form.classList.remove('was-validated');

        // Remove alert after 5 seconds
        setTimeout(() => {
            alertDiv.remove();
        }, 5000);
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Gallery Lightbox Effect (Simple implementation)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            const modalBody = document.querySelector('#galleryModal .modal-body img');
            if (modalBody) {
                modalBody.src = imgSrc;
            }
        });
    });
});
