import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {GiHamburgerMenu} from 'react-icons/gi'
import {AiFillCloseCircle} from 'react-icons/ai'

import './index.css'

class Header extends Component {
  state = {
    showHamburger: false,
  }

  onToggleMenu = () => {
    this.setState(prevState => ({
      showHamburger: !prevState.showHamburger,
    }))
  }

  onCloseMenu = () => {
    this.setState({
      showHamburger: false,
    })
  }

  onClickLogout = () => {
    const {history} = this.props

    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    const {activeTab} = this.props
    const {showHamburger} = this.state

    const activeHome = activeTab === 'HOME' ? 'active' : ''
    const activeCart = activeTab === 'CART' ? 'active' : ''
    const activeProfile = activeTab === 'PROFILE' ? 'active' : ''

    return (
      <>
        <nav className="nav-header">
          <div className="nav-content">
            <Link to="/" className="heading-link">
              <div className="header-logo-content">
                <img
                  src="https://res.cloudinary.com/dfzzwbmcq/image/upload/v1635771529/Group_7420_p9exzb_otapjk.png"
                  alt="website logo"
                  className="header-website-logo"
                />
                <h1 className="header-heading">Tasty Kitchens</h1>
              </div>
            </Link>

            <GiHamburgerMenu
              className="hamburger"
              size={25}
              onClick={this.onToggleMenu}
            />

            <ul className="nav-menu">
              <Link to="/" className={`nav-link ${activeHome}`}>
                <li>Home</li>
              </Link>

              <Link to="/profile" className={`nav-link ${activeProfile}`}>
                <li>Profile</li>
              </Link>

              <Link to="/cart" className={`nav-link ${activeCart}`}>
                <li>Cart</li>
              </Link>

              <button
                type="button"
                className="logout-desktop-btn"
                data-testid="logout-button"
                onClick={this.onClickLogout}
              >
                Logout
              </button>
            </ul>
          </div>
        </nav>

        {showHamburger && (
          <div className="mobile-nav-menu-options">
            <ul className="mobile-nav-menu">
              <Link
                to="/"
                className={`nav-link ${activeHome}`}
                onClick={this.onCloseMenu}
              >
                <li>Home</li>
              </Link>

              <Link
                to="/profile"
                className={`nav-link ${activeProfile}`}
                onClick={this.onCloseMenu}
              >
                <li>Profile</li>
              </Link>

              <Link
                to="/cart"
                className={`nav-link ${activeCart}`}
                onClick={this.onCloseMenu}
              >
                <li>Cart</li>
              </Link>

              <button
                type="button"
                className="logout-mobile-btn"
                data-testid="logout-button"
                onClick={this.onClickLogout}
              >
                Logout
              </button>

              <button
                type="button"
                className="nav-delete-button"
                onClick={this.onCloseMenu}
              >
                <AiFillCloseCircle size={24} />
              </button>
            </ul>
          </div>
        )}
      </>
    )
  }
}

export default withRouter(Header)
