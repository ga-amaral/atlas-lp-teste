import React from 'react';

const StickyMobileBar = () => {
    const message = encodeURIComponent("Olá! Vi o site da Atlas e quero entender como gerar mais clientes com tráfego e automação.");
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=5514991314552&text=${message}&type=phone_number&app_absent=0`;

    return (
        <div className="sticky-mobile-bar">
            <a href="#contato" className="sticky-mobile-bar__btn sticky-mobile-bar__btn--primary">
                Solicitar Diagnóstico
            </a>
            <a href={whatsappUrl} className="sticky-mobile-bar__btn sticky-mobile-bar__btn--whatsapp" target="_blank" rel="noopener noreferrer">
                WhatsApp
            </a>
        </div>
    );
};

export default StickyMobileBar;
