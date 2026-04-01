import React, { useState } from 'react';

/**
 * Cases Section - Social proof and statistics
 */
const Cases = () => {
    const stats = [
        { value: '971%', label: 'ROI Médio' },
        { value: '+300%', label: 'Aumento em Contatos' },
        { value: '85%', label: 'Taxa de Qualificação' },
        { value: '+50', label: 'Clientes Atendidos' },
    ];

    const testimonials = [
        { name: 'Dra. Larissa Pacheco', role: 'Advogada - Direito Bancário', text: 'Eu decidi migrar e consolidar meu escritório no digital com o apoio da ATLAS. Isso transformou minha rotina: hoje, a maior tranquilidade que tenho é saber que posso contar com uma demanda constante e qualificada de clientes.', initials: 'LP' },
        { name: 'Dra. Bianca Viviane', role: 'Advogada - Direito Bancário', text: 'Sou muito grata à ATLAS por ter me ajudado a chegar onde estou. Hoje, a grande satisfação é trabalhar em um escritório com uma dinâmica incrível, pois as ações da ATLAS garantem que novos leads qualificados cheguem todos os dias.', initials: 'BV' },
        { name: 'Dr. Mauricio Castilho', role: 'Médico - Implante Capilar', text: 'É inegável que a gestão de tráfego foi o diferencial para o sucesso da minha estratégia digital. O resultado mais prático foi receber pacientes qualificados, confirmando que uma gestão de tráfego eficiente é fundamental.', initials: 'MC' },
    ];

    return (
        <section className="section section--gray cases" id="cases" aria-labelledby="cases-title">
            <div className="container">
                <header className="section__header">
                    <h2 id="cases-title" className="section__title reveal">Resultados <span className="text-gradient">Comprovados</span></h2>
                    <p className="section__subtitle reveal">Veja o que nossos clientes alcançaram com a metodologia ATLAS.</p>
                </header>

                <div className="cases__stats">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card reveal">
                            <span className="stat-card__value">{stat.value}</span>
                            <span className="stat-card__label">{stat.label}</span>
                        </div>
                    ))}
                </div>

                <h3 className="section__title text-center reveal" style={{ fontSize: 'var(--fs-2xl)', margin: 'var(--spacing-xl) 0' }}>O Que Nossos Clientes Dizem</h3>

                <div className="testimonials__grid">
                    {testimonials.map((t, index) => (
                        <article key={index} className="testimonial-card reveal">
                            <p className="testimonial-card__text">{t.text}</p>
                            <div className="testimonial-card__author">
                                <div className="testimonial-card__avatar">{t.initials}</div>
                                <div className="testimonial-card__info">
                                    <h4>{t.name}</h4>
                                    <p>{t.role}</p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

/**
 * Pricing Section - Sales tiers
 */
const Pricing = () => {
    const plans = [
        { name: 'Starter', desc: 'Ideal para quem está começando no digital', price: 'Consultar', cta: 'Quero Starter', featured: false, features: ['Gestão de mídia básica', '1 plataforma de anúncio', 'Relatórios mensais', 'Landing page simples', 'Suporte via email'] },
        { name: 'Pro', desc: 'Para negócios que querem escalar resultados', price: 'Consultar', cta: 'Eu Quero Pro', featured: true, features: ['Gestão avançada de mídia', '2 plataformas de anúncio', 'Segmentação avançada', 'Landing page otimizada', 'Chatbot WhatsApp', 'Consultoria quinzenal', 'Relatórios semanais'] },
        { name: 'Prime', desc: 'Solução completa para máxima performance', price: 'Consultar', cta: 'Negociar Prime', featured: false, features: ['Gestão multi-plataforma', 'Todas as plataformas', 'Dashboard em tempo real', 'Automações completas', 'Integração CRM', 'Consultoria semanal', 'Suporte prioritário 24/7'] },
    ];

    return (
        <section className="section pricing" id="planos" aria-labelledby="pricing-title">
            <div className="container">
                <header className="section__header">
                    <h2 id="pricing-title" className="section__title reveal">Planos <span className="text-gradient">Para Cada Momento</span></h2>
                    <p className="section__subtitle reveal">Escolha o plano ideal para o estágio do seu negócio. Todos incluem acompanhamento estratégico.</p>
                </header>

                <div className="pricing__grid">
                    {plans.map((plan, index) => (
                        <article key={index} className={`pricing-card ${plan.featured ? 'featured' : ''} reveal`}>
                            {plan.featured && <span className="pricing-card__badge">Mais Popular</span>}
                            <h3 className="pricing-card__name">{plan.name}</h3>
                            <p className="pricing-card__desc">{plan.desc}</p>
                            <div className="pricing-card__price">{plan.price} <span>/ mês</span></div>
                            <ul className="pricing-card__features">
                                {plan.features.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                            <a href="https://api.whatsapp.com/send/?phone=5514991314552&text=Ol%C3%A1+ATLAS%21+Gostaria+de+saber+mais+sobre+seus+servi%C3%A7os&type=phone_number&app_absent=0" className={`btn ${plan.featured ? 'btn--primary' : 'btn--outline'} pricing-card__cta`}>
                                {plan.cta}
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

/**
 * FAQ Section - Accordion
 */
const FAQ = () => {
    const questions = [
        { q: 'Quanto tempo até ver resultado?', a: 'Normalmente, já nas primeiras semanas de campanha começamos a perceber um aumento nos contatos. Os primeiros resultados costumam aparecer entre 2 e 4 semanas, mas os melhores resultados geralmente são alcançados após 6 a 8 semanas de otimização contínua.' },
        { q: 'Qual o investimento mínimo recomendado?', a: 'Recomendamos iniciar com um investimento mínimo de R$ 1.000 a R$ 2.000 por mês em mídia, garantindo um volume adequado de dados para otimizações constantes.' },
        { q: 'Como funciona o processo de contratação?', a: 'Realizamos uma reunião de apresentação totalmente gratuita, onde mostramos nosso produto e serviço e entendemos detalhadamente o seu negócio.' },
        { q: 'Vocês fornecem relatórios detalhados?', a: 'Sim! Fornecemos relatórios detalhados e, conforme a necessidade do cliente, podemos realizar reuniões semanais e mensais para apresentar os resultados.' },
    ];

    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="section section--gray faq" id="faq" aria-labelledby="faq-title">
            <div className="container faq__container">
                <header className="section__header">
                    <h2 id="faq-title" className="section__title reveal">Dúvidas <span className="text-gradient">Frequentes</span></h2>
                </header>

                <div className="faq__list reveal">
                    {questions.map((item, index) => (
                        <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
                            <button className="faq-item__question" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                                <span>{item.q}</span>
                                <span className="faq-item__icon">{openIndex === index ? '−' : '+'}</span>
                            </button>
                            <div className="faq-item__answer">
                                <div className="faq-item__answer-content">{item.a}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { Cases, Pricing, FAQ };
