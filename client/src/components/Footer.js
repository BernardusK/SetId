import React, { Component } from "react";

import "./Footer.css";
import IconDescriptor from "./IconDescriptor";

class Footer extends Component {
  render() {
    const { path } = this.props;
    const menus = [
      {
        key: "wallet",
        img_url: require("../assets/wallet-solid.svg"),
        img_alt: "wallet",
        path: "/dashboard",
        text_caption: "Home"
      },
      {
        key: "scan",
        img_url: require("../assets/qrcode-solid.svg"),
        img_alt: "scan",
        path: "/scan",
        text_caption: "Scan"
      },
      {
        key: "settings",
        img_url: require("../assets/cog-solid.svg"),
        img_alt: "settings",
        path: "/settings",
        text_caption: "Settings"
      }
    ];
    
    return (
      <footer>
        <div className="menu">
          {
            menus.map((menu, index) => {
              menus[index].isMenuHighlighted = (menu.path === path) ? "highlight" : "";
              return (
                <IconDescriptor
                  key={menu.key}
                  data={menu} />
              );
            })
          }
        </div>
      </footer>
    )
  }
}

export default Footer;