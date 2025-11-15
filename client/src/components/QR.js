import React, { Component } from "react";
import QRCode from "qrcode";

import "./QR.css";

class QR extends Component {
  constructor() {
    super();
    this.qr = React.createRef();
  }
  componentDidMount = async () => {
    const { address } = this.props;
    QRCode.toDataURL(address || "", { version: 7 })
    .then(url => {
      this.qr.current.src = url
    })
    .catch(err => {
      console.error(err)
    })
  }
  render() {
    return (
      <img ref={this.qr} alt="qr code" />
    )
  }
}

export default QR;
