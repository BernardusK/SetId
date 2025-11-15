import ReactDOM from "react-dom";
import React, { Component } from "react";

import "./Modal.css";

class Modal extends Component {
  close () { this.props.toggleModal() }
  render() {
    return ReactDOM.createPortal(
      <div className="modal">
        <div
          className="mask"
          onClick={() => this.close()}></div>
        <div className="content">
          <div className="box">
            { this.props.render() }
          </div>
        </div>
      </div>
      ,document.body
    )
  }
}

export default Modal;