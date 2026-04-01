import React from 'react';

const Section = ({ id, className = '', title, subtitle, children, dark = false, gray = false }) => {
    const sectionClass = `section ${dark ? 'section--dark' : ''} ${gray ? 'section--gray' : ''} ${className}`;

    return (
        <section id={id} className={sectionClass}>
            <div className="container">
                {(title || subtitle) && (
                    <header className="section__header">
                        {title && <h2 className="section__title">{title}</h2>}
                        {subtitle && <p className="section__subtitle">{subtitle}</p>}
                    </header>
                )}
                {children}
            </div>
        </section>
    );
};

export default Section;
