import React, { useState } from 'react';

/**
 * Contact Section - Form and WhatsApp Link
 */
const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus({ type: 'info', message: 'Enviando...' });

        // Simulação de envio (Originalmente via n8n webhook)
        try {
            console.log('Dados do formulário:', formData);
            // Simular delay de rede
            await new Promise(resolve => setTimeout(resolve, 1500));
            setStatus({ type: 'success', message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' });
            setFormData({ name: '', email: '', phone: '', message: '' });
        } catch (error) {
            setStatus({ type: 'error', message: 'Erro ao enviar mensagem. Tente o WhatsApp.' });
        }
    };

    return (
        <section className="section contact" id="contato" aria-labelledby="contact-title">
            <div className="container">
                <div className="contact__grid">
                    <div className="contact__info reveal">
                        <h2 id="contact-title" className="section__title">
                            Pronto Para Transformar Seu <span className="text-gradient">Negócio Digital?</span>
                        </h2>
                        <p>Escolha a forma que preferir para iniciar nossa conversa e descubra como podemos multiplicar seus resultados. Responderemos rapidamente!</p>
                        <a href="https://api.whatsapp.com/send/?phone=5514991314552&text=Ol%C3%A1+ATLAS%21+Gostaria+de+saber+mais+sobre+seus+servi%C3%A7os&type=phone_number&app_absent=0" className="contact__whatsapp" target="_blank" rel="noopener noreferrer">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Conversar no WhatsApp
                        </a>
                    </div>

                    <div className="contact__form-wrapper reveal">
                        <form className="contact__form" id="contact-form" onSubmit={handleSubmit}>
                            <div className="form__group">
                                <label htmlFor="name" className="form__label">Nome completo *</label>
                                <input type="text" id="name" name="name" className="form__input" placeholder="Seu nome" required value={formData.name} onChange={handleChange} />
                            </div>

                            <div className="form__group">
                                <label htmlFor="email" className="form__label">Email *</label>
                                <input type="email" id="email" name="email" className="form__input" placeholder="seu@email.com" required value={formData.email} onChange={handleChange} />
                            </div>

                            <div className="form__group">
                                <label htmlFor="phone" className="form__label">WhatsApp *</label>
                                <input type="tel" id="phone" name="phone" className="form__input" placeholder="(00) 00000-0000" required value={formData.phone} onChange={handleChange} />
                            </div>

                            <div className="form__group">
                                <label htmlFor="message" className="form__label">Mensagem (opcional)</label>
                                <textarea id="message" name="message" className="form__textarea" placeholder="Conte um pouco sobre seu negócio..." rows="4" value={formData.message} onChange={handleChange}></textarea>
                            </div>

                            <button type="submit" className="btn btn--primary btn--large form__submit" disabled={status.type === 'info'}>
                                {status.type === 'info' ? 'Enviando...' : 'Enviar Mensagem'}
                            </button>

                            {status.message && (
                                <div className={`status-message ${status.type}`} style={{
                                    marginTop: '1rem',
                                    padding: '1rem',
                                    borderRadius: '8px',
                                    background: status.type === 'success' ? '#D1FAE5' : status.type === 'error' ? '#FEE2E2' : '#DBEAFE',
                                    color: status.type === 'success' ? '#065F46' : status.type === 'error' ? '#991B1B' : '#1E40AF',
                                    fontSize: '0.875rem'
                                }}>
                                    {status.message}
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

/**
 * Main Footer Component
 */
const Footer = () => {
    return (
        <footer className="footer" id="footer" role="contentinfo">
            <div className="container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <span style={{ fontFamily: 'Outfit', fontWeight: 700, fontSize: 28, color: 'white' }}>ATLAS</span>
                        </div>
                        <p className="footer__tagline">Transformamos cliques em clientes reais com tráfego pago estratégico e automações inteligentes.</p>
                    </div>

                    <div className="footer__links">
                        <h4 className="footer__title">Navegação</h4>
                        <ul className="footer__list">
                            <li><a href="#inicio">Início</a></li>
                            <li><a href="#solucoes">Soluções</a></li>
                            <li><a href="#metodologia">Metodologia ATLAS</a></li>
                            <li><a href="#cases">Cases de Sucesso</a></li>
                            <li><a href="#planos">Planos</a></li>
                        </ul>
                    </div>

                    <div className="footer__contact">
                        <h4 className="footer__title">Contato</h4>
                        <ul className="footer__list">
                            <li>📱 (14) 99131-4552</li>
                            <li>✉️ contato@useatlas.com.br</li>
                            <li>📍 Botucatu-SP / Brasil</li>
                        </ul>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copyright">&copy; 2025 ATLAS - Soluções Digitais. Todos os direitos reservados.</p>
                    <p className="footer__credits">
                        Desenvolvido por <a href="https://instagram.com/sougabrielamaral" target="_blank" rel="noopener noreferrer">Gabriel Amaral</a>
                    </p>
                </div>
            </div>
        </footer>
    );
};

export { Contact, Footer };
