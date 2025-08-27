import { NavLink } from "react-router-dom";

export interface Link {
  title: string;
  uri: string;
}

interface Props {
  brandTitle: string;
  links: Link[];
}

const NavBar = ({ brandTitle, links }: Props) => {
  return (
    <nav className="nav">
      <div className="nav__brand">
        <h2>
          <a className="nav__brand-text" href="/">
            {brandTitle}
          </a>
        </h2>
      </div>
      <div>
        <ul className="nav__links">
          {links.map((link, idx) => (
            <li key={`nav-link${idx}`}>
              <NavLink className="nav__link-item" to={link.uri}>
                {link.title}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
