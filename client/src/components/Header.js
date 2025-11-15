import React, { Component } from "react";

import "./Header.css";

class Header extends Component {
  aside() {
    const { render } = this.props;
    if(render) return render();
  }
  render() {
    const { title, subtitle } = this.props;
    return (
      <header className="greetings">
        <div>
          <h1 className="font-bold">{title}</h1>
          <p className="font-light">{subtitle}</p>
        </div>
        {this.aside()}
      </header>
    )
  }
}

export default Header;