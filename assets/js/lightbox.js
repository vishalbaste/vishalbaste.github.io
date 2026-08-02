/* Certificate lightbox — click a thumbnail to open the full image */
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        var lightbox = document.getElementById('lightbox');
        if (!lightbox) return;
        var lightboxImg = document.getElementById('lightbox-img');
        var lightboxCap = document.getElementById('lightbox-caption');
        var closeBtn = lightbox.querySelector('.close');

        function open(src, caption) {
            lightboxImg.src = src;
            lightboxCap.textContent = caption || '';
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
        function close() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(function () { lightboxImg.src = ''; }, 200);
        }

        document.querySelectorAll('.cert-card').forEach(function (card) {
            card.addEventListener('click', function () {
                var img = card.querySelector('.cert-thumb img');
                var title = card.querySelector('.cert-info h3');
                if (img) open(img.getAttribute('data-full') || img.src, title ? title.textContent : '');
            });
        });

        closeBtn.addEventListener('click', close);
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) close();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) close();
        });
    });
})();
