/**
 * Theme Toggle
 * Gerencia alternância entre modo claro e escuro
 * Persiste preferência no localStorage e respeita preferência do sistema
 */

const ThemeToggle = (() => {
    const STORAGE_KEY = 'theme-preference';
    const DARK_CLASS = 'dark';

    // Detecta preferência do sistema
    const getSystemTheme = () => {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    // Obtém tema salvo ou preferência do sistema
    const getSavedTheme = () => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved || getSystemTheme();
    };

    // Aplica tema ao HTML
    const applyTheme = (theme) => {
        const html = document.documentElement;
        if (theme === 'dark') {
            html.classList.add(DARK_CLASS);
        } else {
            html.classList.remove(DARK_CLASS);
        }
    };

    // Alterna tema
    const toggle = () => {
        const html = document.documentElement;
        const isDark = html.classList.contains(DARK_CLASS);
        const newTheme = isDark ? 'light' : 'dark';
        
        applyTheme(newTheme);
        localStorage.setItem(STORAGE_KEY, newTheme);
    };

    // Inicializa tema
    const init = () => {
        const theme = getSavedTheme();
        applyTheme(theme);

        // Setup button listener
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggle);
        }

        // Monitora mudança de preferência do sistema
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
            // Só aplica se não houver preferência salva
            if (!localStorage.getItem(STORAGE_KEY)) {
                applyTheme(e.matches ? 'dark' : 'light');
            }
        });
    };

    return {
        init,
        toggle,
        applyTheme,
        getSavedTheme
    };
})();

// Inicializa ao carregar
document.addEventListener('DOMContentLoaded', ThemeToggle.init);
