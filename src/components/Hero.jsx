import React from 'react';
import heroIllustration from '../assets/images/hero-illustration.svg';

/**
 * Hero Section Component
 * High conversion landing page header
 */
const Hero = () => {
    return (
        <section className="hero" id="inicio" aria-labelledby="hero-title">
            <div className="container hero__container">
                <div className="hero__content">
                    <div className="hero__badge animate-fade-up">
                        ⚡ Especialistas em Conversão Digital
                    </div>

                    <h1 id="hero-title" class="hero__title animate-fade-up animate-delay-1">
                        Transforme Cliques em <span>Clientes Reais</span> — Com Tráfego Pago e Automações Inteligentes
                    </h1>

                    <p className="hero__subtitle animate-fade-up animate-delay-2">
                        Soluções completas de mídia paga + automações para negócios que precisam escalar captação, leads e vendas de forma previsível e escalável.
                    </p>

                    <div className="hero__ctas animate-fade-up animate-delay-3">
                        <a href="https://api.whatsapp.com/send/?phone=5514991314552&text=Ol%C3%A1+ATLAS%21+Gostaria+de+saber+mais+sobre+seus+servi%C3%A7os&type=phone_number&app_absent=0" className="btn btn--primary btn--large" target="_blank" rel="noopener noreferrer">
                            🚀 Solicitar Análise Gratuita
                        </a>
                        <a href="#planos" className="btn btn--secondary btn--large">
                            Ver Planos e Resultados
                        </a>
                    </div>

                    <div className="hero__stats animate-fade-up animate-delay-4">
                        <div className="hero__stat">
                            <span className="hero__stat-value">971%</span>
                            <span className="hero__stat-label">ROI Médio</span>
                        </div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">+300%</span>
                            <span className="hero__stat-label">Aumento Contatos</span>
                        </div>
                        <div className="hero__stat">
                            <span className="hero__stat-value">85%</span>
                            <span className="hero__stat-label">Leads Qualificados</span>
                        </div>
                    </div>
                </div>

                <div className="hero__image animate-fade-right">
                    <img src={heroIllustration}
                        alt="Ilustração de crescimento de negócios com tráfego pago"
                        width="500"
                        height="400"
                        loading="eager" />
                </div>
            </div>
        </section>
    );
};

export default Hero;
