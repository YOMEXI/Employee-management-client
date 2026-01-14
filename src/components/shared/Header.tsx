import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import MegaMenuPanel from "./MegaMenuPanel";
import {
  peopleData,
  operationsData,
  internalResourcesData,
  adminData,
} from "./headerModel"; // Assuming the data you just converted is here
import "./Header.css";
import MobileMenu from "./MobileMenu";
import { Link } from "react-router-dom";

export const Header = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenuEnter = (menu: string | null) => {
    setActiveMenu(menu);
  };

  const handleMenuLeave = () => {
    setActiveMenu(null);
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-container">
          <div className="logo">
            <span className="logo-icon">🏢</span>
            <span className="logo-text">EMS Portal</span>
          </div>
        </div>

        <nav
          className="desktop-nav"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* 1. PEOPLE / DIRECTORY */}
          <div
            className="nav-item"
            onMouseEnter={() => handleMenuEnter("people")}
            onMouseLeave={handleMenuLeave}
          >
            <button
              className="nav-button"
              aria-expanded={activeMenu === "people"}
              aria-haspopup="true"
            >
              People
              <ChevronDown size={16} />
            </button>
            {activeMenu === "people" && (
              <MegaMenuPanel sections={peopleData} onClose={handleMenuLeave} />
            )}
          </div>

          {/* 2. OPERATIONS / SELF-SERVICE */}
          <div
            className="nav-item"
            onMouseEnter={() => handleMenuEnter("operations")}
            onMouseLeave={handleMenuLeave}
          >
            <button
              className="nav-button"
              aria-expanded={activeMenu === "operations"}
              aria-haspopup="true"
            >
              Operations
              <ChevronDown size={16} />
            </button>
            {activeMenu === "operations" && (
              <MegaMenuPanel
                sections={operationsData}
                onClose={handleMenuLeave}
              />
            )}
          </div>

          {/* 3. SIMPLE LINK (No Mega Menu) */}
          <div className="nav-item">
            <a href="/dashboard" className="nav-link">
              Dashboard
            </a>
          </div>

          {/* 4. INTERNAL RESOURCES */}
          <div
            className="nav-item"
            onMouseEnter={() => handleMenuEnter("resources")}
            onMouseLeave={handleMenuLeave}
          >
            <button
              className="nav-button"
              aria-expanded={activeMenu === "resources"}
              aria-haspopup="true"
            >
              Resources
              <ChevronDown size={16} />
            </button>
            {activeMenu === "resources" && (
              <MegaMenuPanel
                sections={internalResourcesData}
                onClose={handleMenuLeave}
              />
            )}
          </div>

          {/* 5. ADMIN / IT */}
          <div
            className="nav-item"
            onMouseEnter={() => handleMenuEnter("admin")}
            onMouseLeave={handleMenuLeave}
          >
            <button
              className="nav-button"
              aria-expanded={activeMenu === "admin"}
              aria-haspopup="true"
            >
              Management
              <ChevronDown size={16} />
            </button>
            {activeMenu === "admin" && (
              <MegaMenuPanel sections={adminData} onClose={handleMenuLeave} />
            )}
          </div>
        </nav>
        <MobileMenu
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />
        <div className="header-actions">
          <Link to="/login">
            <button className="cta-button">Login</button>
          </Link>{" "}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
