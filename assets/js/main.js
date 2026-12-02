document.querySelectorAll('a.page-link').forEach(link => {
    const normalize = url => url.replace(/\/$/, '');

    if (normalize(link.href) === normalize(window.location.href)) {
        link.classList.add('active');
    }
});

const menuToggle = document.querySelector('.mobile-menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');

if (menuToggle && mobileMenu) {
    const closeMenu = (returnFocus = false) => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileMenu.hidden = true;
        if (returnFocus) menuToggle.focus();
    };

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isExpanded));
        menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
        mobileMenu.hidden = isExpanded;
    });

    mobileMenu.addEventListener('click', event => {
        if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', event => {
        if (!mobileMenu.hidden && !mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !mobileMenu.hidden) closeMenu(true);
    });

    window.matchMedia('(min-width: 740px)').addEventListener('change', event => {
        if (event.matches) closeMenu();
    });
}

const desktopNavMenus = Array.from(document.querySelectorAll('.nav-menu-item'));

if (desktopNavMenus.length) {
    const setOpenMenu = activeMenu => {
        desktopNavMenus.forEach(menu => {
            const isOpen = menu === activeMenu;
            menu.classList.toggle('is-open', isOpen);
            menu.querySelector('.nav-menu-label')?.setAttribute('aria-expanded', String(isOpen));
        });
    };

    desktopNavMenus.forEach(menu => {
        menu.addEventListener('pointerenter', () => setOpenMenu(menu));
        menu.addEventListener('pointerleave', () => {
            if (!menu.contains(document.activeElement)) setOpenMenu(null);
        });
        menu.addEventListener('focusin', () => setOpenMenu(menu));
        menu.addEventListener('focusout', event => {
            if (!menu.contains(event.relatedTarget) && !menu.matches(':hover')) setOpenMenu(null);
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        const openMenu = desktopNavMenus.find(menu => menu.classList.contains('is-open'));
        if (!openMenu) return;
        setOpenMenu(null);
        openMenu.querySelector('.nav-menu-label')?.focus();
    });
}
