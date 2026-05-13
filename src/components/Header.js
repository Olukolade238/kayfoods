import logo from '../asset/Kay-logo.png';

function Header() {
    return (
        <header className="header">
            <div className="container flex">
                <div className="logo-container">
                    <img src={logo} alt="Kayfood logo" className="logo" />
                </div>

                <nav className="nav">
                    <ul className="nav-list">
                        <li className="nav-item">
                            <a href="/">Home</a>
                        </li>
                        <li className="nav-item">
                            <a href="/">Menu</a>
                        </li>
                        <li className="nav-item">
                            <a href="/">About</a>
                        </li>
                        <li className="nav-item">
                            <a href="/">Contact</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Header;