function Nav() {
  return (
    <nav className="nav-container">
      <input type="search" placeholder="Искать" className="search-input" />
      <div className="nav-right">
        <ul className="nav-links">
          <li><a href="#">Instagram</a></li>
          <li><a href="#">Контактные данные</a></li>
          <li><a href="#">Регистрация</a></li>
          <li><a href="#">Войти</a></li>
        </ul>
      </div>
    </nav>
  );
}
export default Nav;