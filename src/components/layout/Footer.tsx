import React from 'react';

interface FooterProps {
  currentTime: Date;
  widgetCount: number;
}

const Footer: React.FC<FooterProps> = ({ currentTime, widgetCount }) => {
  return (
    <div className="mt-6 text-center">
      <div className="bg-white rounded-lg shadow-lg p-3">
        <p className="text-sm text-gray-500">
          Connected to Raspberry Pi • Last updated: {currentTime.toLocaleTimeString()} • 
          {widgetCount} widgets active
        </p>
      </div>
    </div>
  );
};

export default Footer;
