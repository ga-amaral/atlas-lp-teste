import React, { useState } from 'react';
import Section from '../components/Section';
import CTAButton from '../components/CTAButton';
import WhatsAppFloating from '../components/WhatsAppFloating';
import StickyMobileBar from '../components/StickyMobileBar';

// Import CSS
import '../styles/home.css';

const Home = () => {
    const [formData, setFormData] = useState({ name: '', whatsapp: '', businessType: '', goal: '' });
    const [formStatus, setFormStatus] = useState({ type: '', message: '' });

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setFormStatus({ type: 'info', message: 'Enviando...' });
        console.log('Lead Event: form_submit', formData);

        // Simulação
        await new Promise(resolve => setTimeout(resolve, 1500));
        setFormStatus({ type: 'success', message: 'Diagnóstico solicitado! Entraremos em contato em breve.' });
        setFormData({ name: '', whatsapp: '', businessType: '', goal: '' });
    };

    return (
        <div className="home-page">
            {/* 1. HERO SECTION */}
            <Section id="inicio" className="hero-cro">
                <div className="hero-cro__content">
                    <div className="hero-cro__badge reveal">⚡ Especialistas em Conversão Digital</div>
                    <h1 className="hero-cro__title reveal">
                        Pare de investir em anúncios que <span>não viram clientes.</span>
                    </h1>
                    <p className="hero-cro__subtitle reveal">
                        Criamos sistemas de aquisição com tráfego pago, páginas de conversão e automações para gerar oportunidades reais de venda todos os dias.
                    </p>
                    <p className="hero-cro__icp reveal">
                        Ideal para advogados, clínicas, consultores e negócios de serviços que buscam previsibilidade.
                    </p>
                    <div className="hero-cro__ctas reveal">
                        <CTAButton href="#contato">Solicitar diagnóstico gratuito</CTAButton>
                        <CTAButton href="https://api.whatsapp.com/send/?phone=5514991314552&text=Olá!%20Vi%20o%20site%20da%20Atlas%20e%20quero%20entender%20como%20gerar%20mais%20clientes%20com%20tráfego%20e%20automação." variant="secondary" external>
                            Falar no WhatsApp
                        </CTAButton>
                    </div>
                    {/* Mini-Proof row */}
                    <div className="hero-cro__mini-proof reveal">
                        <div className="mini-proof__item">✓ Tráfego + Landing + Automação</div>
                        <div className="mini-proof__item">✓ Foco em leads qualificados</div>
                        <div className="mini-proof__item">✓ Otimização contínua por dados</div>
                    </div>
                </div>
            </Section>

            {/* 2. AUTHORITY STRIP */}
            <div className="authority-strip section--gray">
                <div className="container">
                    <div className="authority-strip__grid reveal">
                        <div className="authority-item"><strong>971%</strong> ROI Médio</div>
                        <div className="authority-item"><strong>+300%</strong> Aumento em Contatos</div>
                        <div className="authority-item"><strong>85%</strong> Leads Qualificados</div>
                    </div>
                </div>
            </div>

            {/* 3. SERVICES (Benefits-Oriented) */}
            <Section id="servicos" title="Como ajudamos seu negócio a crescer" subtitle="Soluções focadas em resolver os gargalos da sua aquisição de clientes.">
                <div className="services-cro__grid">
                    <div className="service-card reveal">
                        <div className="service-card__icon">🎯</div>
                        <h3>Gestão de Tráfego Pago</h3>
                        <p className="service-card__problem">Problema: Anúncios sem retorno e leads desqualificados.</p>
                        <ul className="service-card__benefits">
                            <li>Atração de pessoas com intenção real de compra</li>
                            <li>Otimização contínua baseada em dados</li>
                            <li>Menos desperdício de verba</li>
                        </ul>
                    </div>
                    <div className="service-card reveal">
                        <div className="service-card__icon">📄</div>
                        <h3>Landing Pages de Conversão</h3>
                        <p className="service-card__problem">Problema: Visitas que não viram contatos.</p>
                        <ul className="service-card__benefits">
                            <li>Copy orientada à dor e decisão</li>
                            <li>CTAs estratégicos</li>
                            <li>Mais leads com o mesmo tráfego</li>
                        </ul>
                    </div>
                    <div className="service-card reveal">
                        <div className="service-card__icon">🤖</div>
                        <h3>Automações de Atendimento</h3>
                        <p className="service-card__problem">Problema: Perda de leads por falta de follow-up.</p>
                        <ul className="service-card__benefits">
                            <li>Atendimento automático via WhatsApp</li>
                            <li>Pré-qualificação de leads</li>
                            <li>Mais agilidade e fechamento</li>
                        </ul>
                    </div>
                </div>
                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <CTAButton href="#contato">Quero um diagnóstico do meu cenário</CTAButton>
                </div>
            </Section>

            {/* 4. WHO THIS IS FOR / NOT FOR */}
            <Section id="perfil" gray className="is-for-cro">
                <div className="is-for-cro__grid">
                    <div className="is-for__box is-for__box--positive reveal">
                        <h3>Para quem é:</h3>
                        <ul>
                            <li>Negócios de serviços que precisam de leads qualificados</li>
                            <li>Empresas que querem previsibilidade de clientes</li>
                            <li>Quem deseja vender mais com menos esforço manual</li>
                        </ul>
                    </div>
                    <div className="is-for__box is-for__box--negative reveal">
                        <h3>Para quem NÃO é:</h3>
                        <ul>
                            <li>Quem busca resultados milagrosos</li>
                            <li>Quem não quer investir em crescimento</li>
                            <li>Quem não atende leads</li>
                        </ul>
                    </div>
                </div>
            </Section>

            {/* 5. PROCESS */}
            <Section id="processo" title="Nosso Processo" subtitle="Um caminho claro para escalar sua aquisição de clientes.">
                <div className="process-cro__grid">
                    {[
                        { title: "Diagnóstico", text: "Entendemos seu negócio, oferta, público e metas para evitar desperdício de verba." },
                        { title: "Estrutura de aquisição", text: "Configuramos tráfego + página de conversão alinhados com intenção e copy de decisão." },
                        { title: "Automação", text: "Implementamos follow-up e pré-qualificação no WhatsApp para não perder oportunidades." },
                        { title: "Otimização contínua", text: "Ajustes semanais baseados em dados para melhorar CPL, qualidade e conversão." }
                    ].map((step, i) => (
                        <div key={i} className="process-step reveal">
                            <span className="process-step__number">{i + 1}</span>
                            <h4>{step.title}</h4>
                            <p>{step.text}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* 6. PROOF & TESTIMONIALS */}
            <Section id="depoimentos" gray title="O que dizem nossos clientes">
                <div className="testimonials-cro__grid">
                    {[
                        { name: "A. S.", niche: "Consultoria", pain: "Leads vinham sem perfil e o atendimento travava.", solution: "Reestruturação da campanha e automação de follow-up.", outcome: "Mais previsibilidade e melhor qualidade nas conversas." },
                        { name: "L. M.", niche: "Clínica", pain: "Investia em anúncios, mas não tinha constância de agenda.", solution: "Landing page + otimização de tráfego.", outcome: "Aumento de volume e organização do fluxo de contatos." }
                    ].map((t, i) => (
                        <div key={i} className="testimonial-cro reveal">
                            <div className="testimonial-cro__header">
                                <span className="testimonial-cro__avatar">{t.name[0]}</span>
                                <div>
                                    <strong>{t.name}</strong>
                                    <p>{t.niche}</p>
                                </div>
                            </div>
                            <div className="testimonial-cro__body">
                                <p><strong>Antes:</strong> {t.pain}</p>
                                <p><strong>Solução:</strong> {t.solution}</p>
                                <p className="testimonial-cro__outcome"><strong>Resultado:</strong> {t.outcome}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <CTAButton href="#contato">Solicitar diagnóstico semelhante</CTAButton>
                </div>
            </Section>

            {/* 7. CASE STUDY */}
            <Section id="case" className="case-cro" dark>
                <div className="case-cro__content reveal">
                    <span className="case-cro__badge">Estudo de Caso Recente</span>
                    <h3>Multiplicando resultados com automação e tráfego focado</h3>
                    <div className="case-cro__grid">
                        <div>
                            <h4>O Cenário</h4>
                            <p>Cliente de serviços com dependência de indicação e pouco volume previsível.</p>
                        </div>
                        <div>
                            <h4>O Problema</h4>
                            <p>Tráfego sem foco em intenção e ausência de automação geravam perda de leads.</p>
                        </div>
                        <div>
                            <h4>A Solução</h4>
                            <p>Campanhas com segmentação por intenção + landing de conversão + follow-up no WhatsApp.</p>
                        </div>
                        <div className="case-cro__outcome-box">
                            <h4>O Resultado</h4>
                            <p>Mais constância de oportunidades e melhora perceptível na qualidade dos contatos.</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* 8. FAQ */}
            <Section id="faq" title="Dúvidas Frequentes" subtitle="Objeções resolvidas sobre o nosso método.">
                <div className="faq-cro__list">
                    {[
                        { q: "Em quanto tempo começo a ver resultados?", a: "Normalmente há sinais nas primeiras semanas, mas a consistência vem com otimizações contínuas e ajuste de oferta." },
                        { q: "Vocês cuidam do atendimento no WhatsApp?", a: "Criamos automações e fluxos de follow-up; o atendimento final pode ser seu ou do seu time." },
                        { q: "Preciso ter site pronto?", a: "Não. Podemos estruturar a landing page de conversão e integrar com o WhatsApp." }
                    ].map((item, i) => (
                        <details key={i} className="faq-cro__item reveal">
                            <summary>{item.q}</summary>
                            <div className="faq-cro__answer">{item.a}</div>
                        </details>
                    ))}
                </div>
            </Section>

            {/* 9. BUDGET / CONTACT FORM */}
            <Section id="contato" gray title="Receba um diagnóstico personalizado" subtitle="Preencha em 1 minuto. Vamos analisar seu cenário e indicar o melhor caminho.">
                <div className="form-cro__wrapper reveal">
                    <form className="form-cro" onSubmit={handleFormSubmit}>
                        <div className="form-cro__group">
                            <label>Seu nome</label>
                            <input type="text" name="name" required value={formData.name} onChange={handleFormChange} placeholder="Digte seu nome" />
                        </div>
                        <div className="form-cro__group">
                            <label>WhatsApp</label>
                            <input type="tel" name="whatsapp" required value={formData.whatsapp} onChange={handleFormChange} placeholder="(00) 00000-0000" />
                        </div>
                        <div className="form-cro__group">
                            <label>Seu negócio</label>
                            <select name="businessType" required value={formData.businessType} onChange={handleFormChange}>
                                <option value="">Selecione...</option>
                                <option value="Advocacia">Advocacia</option>
                                <option value="Clínica / Saúde">Clínica / Saúde</option>
                                <option value="Consultoria">Consultoria</option>
                                <option value="Negócio local">Negócio local</option>
                                <option value="Outros">Outros</option>
                            </select>
                        </div>
                        <div className="form-cro__group">
                            <label>O que você quer melhorar agora?</label>
                            <textarea name="goal" required value={formData.goal} onChange={handleFormChange} placeholder="Ex.: mais leads qualificados, melhorar conversão, automatizar atendimento..."></textarea>
                        </div>
                        <button type="submit" className="btn btn--primary btn--large" style={{ width: '100%' }} disabled={formStatus.type === 'info'}>
                            {formStatus.type === 'info' ? 'Solicitando...' : 'Solicitar diagnóstico'}
                        </button>
                        <p className="form-cro__privacy">Ao enviar, você concorda em ser contatado(a) pela Atlas para fins de diagnóstico e proposta.</p>
                        {formStatus.message && <p className={`form-cro__status ${formStatus.type}`}>{formStatus.message}</p>}
                    </form>
                </div>
            </Section>

            {/* 10. FINAL CTA */}
            <Section className="final-cta text-center reveal">
                <h2>Pronto para escalar sua aquisição?</h2>
                <p>Não deixe mais leads qualificados escaparem. Vamos construir seu sistema de vendas.</p>
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <CTAButton href="#contato">Quero começar agora</CTAButton>
                    <CTAButton href="https://api.whatsapp.com/send/?phone=5514991314552" variant="secondary" external>Chamar no WhatsApp</CTAButton>
                </div>
            </Section>

            <WhatsAppFloating />
            <StickyMobileBar />
        </div>
    );
};

export default Home;
