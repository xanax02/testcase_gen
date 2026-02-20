import React, { useState, useRef, useLayoutEffect } from 'react';
import ReactDOM from 'react-dom';
import { FaInfoCircle } from 'react-icons/fa';
import './InfoTooltip.scss';

const InfoTooltip = ({ title, content, formula }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const iconRef = useRef(null);
  const tooltipRef = useRef(null);

  useLayoutEffect(() => {
    if (isVisible && iconRef.current && tooltipRef.current) {
      const iconRect = iconRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const SPACE = 10;
      
      let top = iconRect.top - tooltipRect.height - SPACE;
      let left = iconRect.left + (iconRect.width / 2) - (tooltipRect.width / 2);

      if (top < 0) top = iconRect.bottom + SPACE;
      if (left + tooltipRect.width > window.innerWidth) left = window.innerWidth - tooltipRect.width - SPACE;
      if (left < 0) left = SPACE;

      setCoords({ top, left });
    }
  }, [isVisible]);

  const tooltipElement = (
    <div 
      className="tooltip-portal-card"
      ref={tooltipRef}
      style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
    >
      {title && <div className="tooltip-header">{title}</div>}
      <div className="tooltip-body">{content}</div>
      {formula && <div className="tooltip-formula"><strong>Formula:</strong> {formula}</div>}
    </div>
  );

  return (
    <>
      <span 
        className="info-tooltip-container"
        ref={iconRef}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        <FaInfoCircle size={14} />
      </span>
      {isVisible && ReactDOM.createPortal(tooltipElement, document.body)}
    </>
  );
};

export default InfoTooltip;