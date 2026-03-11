export function set_theme(theme: string) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

export function get_theme() {
    const stored_theme = localStorage.getItem('theme');
    if (stored_theme) {
        return stored_theme;
    } else {
        return 'basis_wit';
    }
}