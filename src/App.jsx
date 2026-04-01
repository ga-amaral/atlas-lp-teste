import React, { useEffect } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import { Footer } from './components/FooterContact';

// Common CSS
import './components/Header.css';
import './components/FooterContact.css';

/**
 * ATLAS Website V2 - Componente Principal (CRO Optimized)
 * @author Gabriel Amaral
 * @version 2.0.0
 * @since 29/12/2025
 */
function App() {
    useEffect(() => {
        // Esconder preloader após carregamento
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 500);
        }

        /**
         * Reveal on Scroll - Intersection Observer
         */
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.reveal');
        revealElements.forEach(el => observer.observe(el));

        return () => {
            revealElements.forEach(el => observer.unobserve(el));
        };
    }, []);

    return (
        <div className="app">
            {/* Preloader */}
            <div className="preloader" id="preloader" aria-hidden="true">
                <div className="preloader__spinner"></div>
            </div>

            {/* Skip Link para Acessibilidade */}
            <a href="#main-content" className="skip-link">Pular para o conteúdo</a>

            <Header />

            <main id="main-content">
                <Home />
            </main>

            <Footer />
        </div>
    );
}

export default App;
