import LogoImg from "./assets/Logo Vector.svg";
import SearchIcon from './assets/Vector.svg'
import './header.css'
import Favor from './assets/Favorites.svg'
import Cart from './assets/Cart.svg'
import User from './assets/User.svg'

export default function HeaderPage() {
  return (
    <header>
      <div className="container d-flex p-3 justify-content-between align-items-center">
        <img className="" src={LogoImg} alt="" />
        <div className="Input">
            <img src={SearchIcon} alt="" />
        <input id="searchInput" type="text" placeholder="Search" />
        </div>
        <nav className="navLinks d-flex gap-4 align-items-center">
            <a>Home</a>
            <a>About</a>
            <a>Contact Us</a>
            <a>Blog</a>
        </nav>
        <nav className="navIcons d-flex gap-4 align-items-center">
            <img src={Favor} alt="" />
            <img src={Cart} alt="" />
            <img src={User} alt="" />
        </nav>
      </div>
    </header>
  );
}
