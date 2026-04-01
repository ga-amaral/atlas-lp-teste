import React from 'react';

/**
 * About Section - Features Gabriel Amaral
 */
const About = () => {
    return (
        <section className="section section--gray about" id="sobre" aria-labelledby="about-title">
            <div className="container">
                <div className="about__grid">
                    <div className="about__image reveal">
                        <div className="about__photo-placeholder">
                            <span>GA</span>
                        </div>
                    </div>

                    <div className="about__content reveal">
                        <span className="about__badge">Quem Sou</span>
                        <h2 id="about-title" className="about__name">Gabriel Amaral</h2>
                        <p className="about__role">Especialista em Tráfego Pago & Automações</p>
                        <div className="about__description">
                            Sou especialista em tráfego pago e automações, ajudando empresas e profissionais a conquistarem resultados reais no digital. Com experiência em diversos segmentos, desenvolvi a Metodologia ATLAS para garantir que cada investimento em mídia gere retorno mensurável e escalável.<br /><br />Minha missão é simplificar o marketing digital e entregar resultados que transformam negócios.
                        </div>
                        <a href="https://api.whatsapp.com/send/?phone=5514991314552&text=Ol%C3%A1+ATLAS%21+Gostaria+de+saber+mais+sobre+seus+servi%C3%A7os&type=phone_number&app_absent=0" className="btn btn--primary btn--large about__cta" target="_blank" rel="noopener noreferrer">
                            Falar com Gabriel
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

/**
 * Methodology Section - ATLAS framework
 */
const Methodology = () => {
    const steps = [
        { letter: 'A', title: 'Automação', desc: 'Reduz trabalho manual e acelera follow-ups para nunca perder uma oportunidade' },
        { letter: 'T', title: 'Tecnologia', desc: 'Dados + integrações que geram decisões certeiras baseadas em números reais' },
        { letter: 'L', title: 'Leads', desc: 'Fluxo previsível e qualificado de potenciais clientes para seu negócio' },
        { letter: 'A', title: 'Aquisição', desc: 'Estratégias para captar os clientes certos no momento certo' },
        { letter: 'S', title: 'Sistema', desc: 'Processos claros e repetíveis que escalam com seu crescimento' },
    ];

    return (
        <section className="section section--dark methodology" id="metodologia" aria-labelledby="methodology-title">
            <div className="container">
                <header className="section__header">
                    <h2 id="methodology-title" className="section__title reveal">Metodologia ATLAS</h2>
                    <p className="section__subtitle reveal">Nosso framework exclusivo que garante resultados consistentes para seu negócio.</p>
                </header>

                <div className="methodology__grid">
                    {steps.map((step, index) => (
                        <article key={index} className="method-card reveal">
                            <div className="method-card__letter">{step.letter}</div>
                            <h3 className="method-card__title">{step.title}</h3>
                            <p className="method-card__desc">{step.desc}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { About, Methodology };
