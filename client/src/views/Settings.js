import React, { Component } from "react";

import Footer from "../components/Footer";
import Header from "../components/Header";
import Badge from "../components/Badge";

import { splitUrl } from "../utils/multitool";
import "./Settings.css";

class Settings extends Component {
  render() {
    const settingsItem = [
      // {
      //   key: 1,
      //   img_url: require('../assets/star-solid.svg'),
      //   img_alt: "rating",
      //   title: "Rate Us",
      //   subtitle: "Give us a review on Play Store and App Store",
      //   background_color: "rgb(238, 111, 45)"
      // },
      {
        key: 2,
        img_url: require('../assets/book-solid.svg'),
        img_alt: "faq",
        title: "FAQ",
        subtitle: "Frequently asked questions",
        background_color: "rgb(246, 205, 91)",
        onClick: () => {
          this.props.history.push('/faq');
        }
      },
      {
        key: 3,
        img_url: require('../assets/external-link-alt-solid.svg'),
        img_alt: "external-link",
        title: "Refer to Friends",
        subtitle: "Let others know about the app",
        background_color: "rgb(71, 46, 137)",
        onClick: () => {
          window.location = "mailto:?subject=Referring a friend!&body=Welcome and join us."
        }
      }
    ]
    return (
      <>
        <Header
          title="Settings"
          subtitle="Update your settings and many more!" />
        <main>
          <div className="settings-list">
              {
                settingsItem.map(setting => {
                  return (
                    <div 
                      key={setting.key}
                      className="settings-list-item">
                      <Badge
                        shape="square"
                        style={{"backgroundColor": setting.background_color}} 
                        icon={() => (<img src={setting.img_url} alt={setting.img_alt} />)} />
                      <div className="list-item-provider">
                        <div className="list-item-descriptor" onClick={setting.onClick ? () => setting.onClick() : () => {}}>
                          <span className="name font-bold">{setting.title}</span>
                          <span>{setting.subtitle}</span>
                        </div>
                        <img className="list-item-arrow" src={require('../assets/chevron-right-solid.svg')} alt="right-arrow" />
                      </div>
                    </div>
                  )
                })
              }
          </div>
        </main>
        <Footer
          path={splitUrl(this.props.match.path)} />
      </>
    )
  }
}

export default Settings;