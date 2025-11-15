import React, { Component } from "react";
import { BrowserQRCodeReader } from '@zxing/library';

import Footer from "../components/Footer";

import { splitUrl } from "../utils/multitool";
import "./Scan.css";

class Scan extends Component {
  constructor(props) {
    super();
    this.qr = React.createRef();
    this.video = React.createRef();
    // this.text = React.createRef();
    this.result = React.createRef();
    console.log(props);
  }

  decodeOnce(codeReader, selectedDeviceId) {
    codeReader.decodeFromInputVideoDevice(selectedDeviceId, this.video.current).then((result) => {
      console.log(result)
      this.props.history.push({
        pathname: "/dashboard",
        state: { data: result }
      });
      // this.result.current.innerText = result;
    }).catch((err) => {
      console.error(err)
    })
  }
  componentDidMount = async () => {
    let arr = [];
    let devices;
    const codeReader = new BrowserQRCodeReader();
    await codeReader.listVideoInputDevices()
      .then(videoInputDevice => {
        videoInputDevice.forEach(device => {
          console.log(`${device.label}, ${device.deviceId}`)
          devices = device.deviceId;
          arr.push(device.deviceId);
        })
      })
      .catch(err => {
        console.log(err)
      })
    // console.log(this.text);
    console.log('lewat')
    // this.text.current.innerText = arr.join(' ');
    this.decodeOnce(codeReader, devices);
  }
  render() {
    return (
      <>
        {/* <span ref={this.text}></span> */}
        <video ref={this.video} />
        {/* <span ref={this.result}></span> */}
        <Footer
          path={splitUrl(this.props.match.path)} />
      </>
    )
  }
}

export default Scan;