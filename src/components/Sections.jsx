import React from 'react';

/**
 * Problems Section - Highlights customer pain points
 */
const Problems = () => {
    const problems = [
        { icon: '💸', title: 'Investir em anúncios e não ter retorno', desc: 'Gastar dinheiro sem ver resultados concretos no seu faturamento' },
        { icon: '👤', title: 'Receber leads desqualificados', desc: 'Perder tempo com pessoas que não têm interesse real no seu serviço' },
        { icon: '📊', title: 'Não saber se está dando resultado', desc: 'Falta de transparência e rastreamento dos resultados reais' },
        { icon: '⏰', title: 'Perder vendas por falta de follow-up', desc: 'Deixar leads quentes esfriarem por falta de acompanhamento automatizado' },
        { icon: '🌐', title: 'Site bonito mas sem conversões', desc: 'Visitas que não se transformam em oportunidades de negócio' },
        { icon: '🔗', title: 'Falta de estratégia integrada', desc: 'Campanhas desconectadas que não conversam entre si' },
    ];

    return (
        <section className="section problems" id="problemas" aria-labelledby="problems-title">
            <div className="container">
                <header className="section__header">
                    <h2 id="problems-title" className="section__title reveal">
                        Você está cansado de investir em marketing <span className="text-gradient">sem resultados?</span>
                    </h2>
                    <p className="section__subtitle reveal">
                        Se você se identifica com algum desses problemas, podemos ajudar.
                    </p>
                </header>

                <div className="problems__grid">
                    {problems.map((problem, index) => (
                        <article key={index} className="problem-card reveal">
                            <div className="problem-card__icon">{problem.icon}</div>
                            <div className="problem-card__content">
                                <h3>{problem.title}</h3>
                                <p>{problem.desc}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

/**
 * Solutions Section - Highlights services provided
 */
const Solutions = () => {
    const solutions = [
        { icon: '📈', title: 'Tráfego Pago Estratégico', desc: 'Campanhas otimizadas que atraem clientes prontos para comprar', features: ['Google Ads', 'Meta Ads', 'LinkedIn Ads'] },
        { icon: '🎯', title: 'Landing Pages que Convertem', desc: 'Páginas focadas em transformar visitantes em leads qualificados', features: ['Alta conversão', 'Design profissional', 'Mobile-first'] },
        { icon: '🏢', title: 'Sites Institucionais', desc: 'Presença digital que transmite autoridade e confiança', features: ['Páginas de vendas', 'Sites institucionais', 'Otimização SEO'] },
        { icon: '📊', title: 'Rastreamento Inteligente', desc: 'Saiba exatamente de onde vêm seus melhores clientes', features: ['Analytics avançado', 'Rastreamento de leads', 'Dashboards tempo real'] },
        { icon: '🤖', title: 'Chatbots 24/7', desc: 'Atendimento automatizado que qualifica leads enquanto você dorme', features: ['Atendimento contínuo', 'Qualificação automática', 'Integração CRM'] },
        { icon: '⚙️', title: 'Automações Personalizadas', desc: 'Fluxos que nutrem e convertem leads no piloto automático', features: ['Email marketing', 'Sequências automáticas', 'Nurturing de leads'] },
    ];

    return (
        <section className="section solutions" id="solucoes" aria-labelledby="solutions-title">
            <div className="container">
                <header className="section__header">
                    <h2 id="solutions-title" className="section__title reveal">
                        A ATLAS entrega <span className="text-gradient">resultados reais</span> e mensuráveis
                    </h2>
                    <p className="section__subtitle reveal">
                        Transformamos sua mídia paga e automações em um sistema que captura, qualifica e converte.
                    </p>
                </header>

                <div className="solutions__grid">
                    {solutions.map((svc, index) => (
                        <article key={index} className="solution-card reveal">
                            <div className="solution-card__icon">{svc.icon}</div>
                            <h3 className="solution-card__title">{svc.title}</h3>
                            <p className="solution-card__desc">{svc.desc}</p>
                            <ul className="solution-card__features">
                                {svc.features.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { Problems, Solutions };
