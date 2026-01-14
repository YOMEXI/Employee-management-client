import React, { useLayoutEffect, useRef } from "react";
import type { MenuSection } from "./headerModel";
import MegaMenuCard from "./MegaMenuCard";
import "./MegaMenuPanel.css";

interface MegaMenuPanelProp {
  sections: MenuSection[];
  onClose: () => void;
}

export const MegaMenuPanel: React.FC<MegaMenuPanelProp> = ({
  sections,
  onClose,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

//   useLayoutEffect(() => {
//     const panel = panelRef.current;
//     if (!panel) return;

//     const alignPanel = () => {
//       // Get the position of the parent element
//       const parent = panel.parentElement;
//       if (parent) {
//         const parentRect = parent.getBoundingClientRect();
//         // Shift the menu left by exactly the distance the parent is from the edge
//         panel.style.left = `-${parentRect.left}px`;
//         // Force the width to the viewport width
//         panel.style.width = '100vw';
//       }
//     };

//     alignPanel();
//     window.addEventListener("resize", alignPanel);
//     return () => window.removeEventListener("resize", alignPanel);
//   }, []);

  return (
    <div ref={panelRef} className="mega-menu-panel" role="menu">
      <div className="mega-menu-content">
        {sections.map((section, idx) => (
          <div key={idx} className="mega-menu-section">
            <h2 className="section-title">{section.title}</h2>
            <div className="section-items">
              {section.items.map((item, itemIdx) => (
                <MegaMenuCard key={itemIdx} {...item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MegaMenuPanel;