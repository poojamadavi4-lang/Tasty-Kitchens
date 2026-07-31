import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {
    username: '',
    password: '',
    showSubmitError: false,
    errorMsg: '',
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    this.setState({
      showSubmitError: true,
      errorMsg,
    })
  }

  onSubmitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state

    const userDetails = {
      username,
      password,
    }

    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch('https://apis.ccbp.in/login', options)
    const data = await response.json()

    if (response.ok) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, showSubmitError, errorMsg} = this.state

    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="login-bg-container">
        <form className="form-container" onSubmit={this.onSubmitForm}>
          <img
            src="https://res.cloudinary.com/dfzzwbmcq/image/upload/v1636621477/Rectangle_1457_1_rrwlss.png"
            alt="website login"
            className="login-website-logo"
          />

          <div className="login-inputs-container">
            <div className="logo-content">
              <img
                src="https://res.cloudinary.com/dfzzwbmcq/image/upload/v1635771529/Group_7420_p9exzb_otapjk.png"
                alt="website logo"
                className="website-logo"
              />

              <h1 className="heading">Tasty Kitchens</h1>
            </div>

            <h1 className="login-heading">Login</h1>

            <div className="input-container">
              <label htmlFor="username" className="input-label">
                USERNAME
              </label>

              <input
                id="username"
                type="text"
                value={username}
                className="input"
                onChange={this.onChangeUsername}
              />
            </div>

            <div className="input-container">
              <label htmlFor="password" className="input-label">
                PASSWORD
              </label>

              <input
                id="password"
                type="password"
                value={password}
                className="input"
                onChange={this.onChangePassword}
              />

              {showSubmitError && <p className="error-message">*{errorMsg}</p>}
            </div>

            <button type="submit" className="login-button">
              Login
            </button>
          </div>
        </form>

        <img
          src="https://res.cloudinary.com/dfzzwbmcq/image/upload/v1635943732/Rectangle_1456_c5aarj.png"
          alt="website login"
          className="login-lg-website-logo"
        />
      </div>
    )
  }
}

export default Login
