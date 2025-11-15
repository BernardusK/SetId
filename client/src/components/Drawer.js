import ReactDOM from "react-dom";
import React, { Component } from "react";

import IconDescriptor from "./IconDescriptor";

import "./Drawer.css";

class Drawer extends Component {
  close () { this.props.toggle() }
  render() {
    const { visibility, menus } = this.props;
    const isDrawerOpened = visibility ? "open" : "close";
    
    return ReactDOM.createPortal(
      <div>
        <div className={`drawer ${isDrawerOpened}`}>
          <div
            className="mask"
            onClick={() => this.close()}></div>
          <div className="wrapper">
            <div className="content">
              {this.props.render()}
              <div className="menu">
                {
                  menus.map((menu, index) => {
                    menus[index].isMenuHighlighted = "";
                    return (
                      <IconDescriptor
                        key={menu.key}
                        data={menu}
                        onClick={() => {
                          if (menu.onClick)
                            menu.onClick();
                          this.close()
                        }} />
                    );
                  })
                }
              </div>
            </div>
          </div>
        </div>
      </div>,
      document.body
    )
  }
}

export default Drawer;
