import style from './Navbar.module.css'
function Navbar() {

    return <nav className={`${style.BgColor} navbar navbar-expand-lg navbar-dark text-uppercase fw-bold p-4`}>
        <div className="container-fluid">
            <a className="navbar-brand fs-3 " href="#">Start Bootstrap</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse " id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <a className={`nav-link ${style.navLink}`} href="#">Portfolio</a>
                    </li>
                    <li className="nav-item">
                        <a className={`nav-link ${style.navLink}`} href="#">About</a>
                    </li>
                    <li className="nav-item">
                        <a className={`nav-link ${style.navLink}`} href="#">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
}
export default Navbar;