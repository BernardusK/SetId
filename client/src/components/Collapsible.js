import React, { Component } from "react";

import "./Collapsible.css";

class Collapsible extends Component {
  constructor() {
    super();
    this.state = {
      toggle: false
    }
  }
  render() {
    const { onClick, question, answer } = this.props;
    const iconRotation = this.state.toggle ? "rotate" : "";
    const childrenTransition = this.state.toggle ? "transiate" : "";
    return (
      <div className="collapsible">
        <div className="collapsible--parent" onClick={() => {
          this.setState(prevState => ({ toggle: !prevState.toggle }));
        }}>
          <span className="text">{question}</span>
          <img className={`icon ${iconRotation}`} src={require('../assets/chevron-right-solid.svg')} alt="arrow-right" />
        </div>
        <div className={`collapsible--children ${childrenTransition}`}>
          {answer()}
        </div>
      </div>
    )
  }
}

export default Collapsible;
