import React from "react";

function Footer() {
  const d = new Date();

  return (
    <footer className="relative border-t border-border/60 bg-background/60 backdrop-blur-sm py-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-muted-foreground text-sm">
          @{d.getFullYear()} Taylin. This website is front-end only.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
