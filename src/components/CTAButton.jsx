import React from 'react';

const CTAButton = ({
    href,
    children,
    variant = 'primary',
    size = 'large',
    className = '',
    onClick,
    external = false
}) => {
    const baseClass = variant === 'primary' ? 'btn btn--primary' : 'btn btn--secondary';
    const sizeClass = size === 'large' ? 'btn--large' : '';
    const fullClass = `${baseClass} ${sizeClass} ${className}`.trim();

    const props = {
        className: fullClass,
        onClick: onClick,
        'data-event': variant === 'primary' ? 'cta_primary_click' : 'cta_secondary_click'
    };

    if (external) {
        return (
            <a href={href} {...props} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        );
    }

    return (
        <a href={href} {...props}>
            {children}
        </a>
    );
};

export default CTAButton;
