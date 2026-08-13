import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-outline-variant mt-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-margin-x py-8 md:py-stack-lg max-w-container-max mx-auto gap-4">
        <div className="text-label-sm font-bold text-on-surface">
          © 2024 TradingView, Inc.
        </div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
          <a
            className="text-body-md text-text-muted hover:text-primary underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Terms of Use
          </a>
          <a
            className="text-body-md text-text-muted hover:text-primary underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Privacy Policy
          </a>
          <a
            className="text-body-md text-text-muted hover:text-primary underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Cookies
          </a>
          <a
            className="text-body-md text-text-muted hover:text-primary underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Disclaimer
          </a>
          <a
            className="text-body-md text-text-muted hover:text-primary underline transition-colors"
            href="#"
            onClick={(e) => e.preventDefault()}
          >
            Status
          </a>
        </div>
      </div>
    </footer>
  );
};
