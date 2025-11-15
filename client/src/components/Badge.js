import React, { Component } from "react";

import "./Badge.css";

class Badge extends Component {
  render() {
    const { text, shape, icon, ...rest } = this.props;
    let shapeType;
    switch(shape) {
      case 'round':
        shapeType = 'round';
        break;
      case 'square':
        shapeType = 'square';
        break;
      case 'rectangle':
        shapeType = 'rectangle';
        break;
      default:
        break;
    }
    return (
      <div className={`badge ${shapeType}`} {...rest}>
        { text ? text : icon() }
      </div>
    )
  }
}

export default Badge;