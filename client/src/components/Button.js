import React, { Component } from "react";

import "./Button.css";

class Button extends Component {
  render() {
    const { render, style } = this.props;
    return (
      <button className="button" style={style}>{render()}</button>
    )
  }
}

export default Button;