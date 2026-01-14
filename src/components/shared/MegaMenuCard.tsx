import { ChevronRight } from "lucide-react";
import type { MenuItem } from "./headerModel";
import "./MegaMenuCard.css";

const MegaMenuCard: React.FC<MenuItem> = ({
  title,
  description,
  icon,
  href,
}) => (
  <a href={href} className="mega-menu-card" role="menuitem">
    <div className="card-icon">{icon}</div>
    <div className="card-content">
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
    <ChevronRight className="card-arrow" size={20} />
  </a>
);

export default MegaMenuCard;
