import React, { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import {
  peopleData,
  operationsData,
  internalResourcesData,
  adminData,
} from "./headerModel";
import  "./MobileMenu.css";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  if (!isOpen) return null;

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  // Helper to flatten sections and map items
  const renderMobileItems = (sections: any[]) => {
    return sections
      .flatMap((section) => section.items)
      .map((item, idx) => (
        <a
          key={idx}
          href={item.href}
          className="mobile-menu-item"
          onClick={onClose}
        >
          <span className="mobile-item-icon">{item.icon}</span>
          <div>
            <div className="mobile-item-title">{item.title}</div>
            <div className="mobile-item-description">{item.description}</div>
          </div>
        </a>
      ));
  };

  return (
    <div
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="EMS Mobile navigation"
    >
      <div className="mobile-menu-header">
        <span className="mobile-menu-title">EMS Portal</span>
        <button
          onClick={onClose}
          className="mobile-close-btn"
          aria-label="Close menu"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="mobile-menu-content">
        {/* 1. PEOPLE SECTION */}
        <div className="mobile-menu-section">
          <button
            className="mobile-section-header"
            onClick={() => toggleSection("people")}
            aria-expanded={expandedSection === "people"}
          >
            <span>People</span>
            <ChevronDown
              size={20}
              style={{
                transform:
                  expandedSection === "people" ? "rotate(180deg)" : "rotate(0)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {expandedSection === "people" && (
            <div className="mobile-section-content">
              {renderMobileItems(peopleData)}
            </div>
          )}
        </div>

        {/* 2. OPERATIONS SECTION */}
        <div className="mobile-menu-section">
          <button
            className="mobile-section-header"
            onClick={() => toggleSection("operations")}
            aria-expanded={expandedSection === "operations"}
          >
            <span>Operations</span>
            <ChevronDown
              size={20}
              style={{
                transform:
                  expandedSection === "operations"
                    ? "rotate(180deg)"
                    : "rotate(0)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {expandedSection === "operations" && (
            <div className="mobile-section-content">
              {renderMobileItems(operationsData)}
            </div>
          )}
        </div>

        {/* 3. STATIC LINK */}
        <a href="/dashboard" className="mobile-menu-link" onClick={onClose}>
          Dashboard
        </a>

        {/* 4. RESOURCES SECTION */}
        <div className="mobile-menu-section">
          <button
            className="mobile-section-header"
            onClick={() => toggleSection("resources")}
            aria-expanded={expandedSection === "resources"}
          >
            <span>Resources</span>
            <ChevronDown
              size={20}
              style={{
                transform:
                  expandedSection === "resources"
                    ? "rotate(180deg)"
                    : "rotate(0)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {expandedSection === "resources" && (
            <div className="mobile-section-content">
              {renderMobileItems(internalResourcesData)}
            </div>
          )}
        </div>

        {/* 5. MANAGEMENT SECTION */}
        <div className="mobile-menu-section">
          <button
            className="mobile-section-header"
            onClick={() => toggleSection("admin")}
            aria-expanded={expandedSection === "admin"}
          >
            <span>Management</span>
            <ChevronDown
              size={20}
              style={{
                transform:
                  expandedSection === "admin" ? "rotate(180deg)" : "rotate(0)",
                transition: "transform 0.3s ease",
              }}
            />
          </button>
          {expandedSection === "admin" && (
            <div className="mobile-section-content">
              {renderMobileItems(adminData)}
            </div>
          )}
        </div>
      </nav>

      <div className="mobile-menu-footer">
        <button className="mobile-cta-btn">Employee Login</button>
      </div>
    </div>
  );
};

export default MobileMenu;
