import React, { Component } from "react";

import "./InputField.css";

class InputField extends Component {
  render() {
    const { id, label, column, style } = this.props;
    const classes = (column ? "column" : "block")
    return (
      <div className={`input-field ${classes}`} style={style}>
        <label htmlFor={id}>{label}</label>
        <input id={id} type="text" className="input" />
      </div>
    )
  }
}

export default InputField;