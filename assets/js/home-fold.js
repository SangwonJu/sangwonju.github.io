/* About page, wide screens: the About text and the photo start 40px under
   the navbar, the same gap as on every other tab. */
(function () {
    var GAP = 40;
    function fit() {
        var main = document.querySelector('main');
        var head = document.querySelector('main .text-profile-bio');
        var nav = document.querySelector('nav.site-nav');
        if (!main || !head || !nav) return;
        if (window.innerWidth < 992) { main.style.paddingTop = ''; return; }
        main.style.paddingTop = '0px';
        var navBottom = nav.getBoundingClientRect().bottom;
        var top = head.getBoundingClientRect().top;
        main.style.paddingTop = Math.max(0, GAP - (top - navBottom)) + 'px';
    }
    fit();
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
