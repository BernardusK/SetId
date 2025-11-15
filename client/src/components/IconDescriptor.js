import React, { Component } from "react";
import { Link } from "react-router-dom";

import "./IconDescriptor.css";

class IconDescriptor extends Component {
  func() {
    const { onClick } = this.props;
    if(onClick) onClick();
  }
  render() {
    const { data } = this.props;
    
    return (
      <Link to={data.path} className={`icon ${data.isMenuHighlighted}`} onClick={() => this.func()}>
        <img src={data.img_url} alt={data.img_alt} />
        <span>{data.text_caption}</span>
      </Link>
    )
  }
}

export default IconDescriptor;
