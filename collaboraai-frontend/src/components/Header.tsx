import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4">
      {/* Navigation Bar */}
      <div className="container mx-auto flex items-center justify-between rounded-full bg-black/40 backdrop-blur-lg px-4 py-3">
        
        {/* Logo */}
        <Link to="/" className="flex flex-shrink-0 items-center space-x-2">
          <img
            src={logo}
            alt="CollaborAI Logo"
            className="h-9 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
            Fonctionnalités
          </a>
          <a href="#pricing" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
            Prix
          </a>
          <a href="#integrations" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
            Intégrations
          </a>
          <a href="#blog" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
            Blog
          </a>
        </nav>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Link to="/signin">
            <Button 
              variant="ghost" 
              size="sm" 
              className="hover:bg-[#FF006E]/20 transition-colors"
            >
              Connexion
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="cta" size="sm">
              Essayer gratuitement
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="container mx-auto mt-2 md:hidden rounded-xl bg-black/40 backdrop-blur-lg p-4">
          <nav className="flex flex-col space-y-4">
            <a href="#features" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
              Fonctionnalités
            </a>
            <a href="#pricing" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
              Prix
            </a>
            <a href="#integrations" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
              Intégrations
            </a>
            <a href="#blog" className="text-foreground-muted hover:text-[#FF006E] transition-smooth">
              Blog
            </a>
            <div className="flex flex-col space-y-2 border-t border-white/10 pt-4">
              <Link to="/signin">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full hover:bg-[#FF006E]/20 transition-colors"
                >
                  Connexion
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="cta" size="sm" className="w-full">
                  Essayer gratuitement
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
