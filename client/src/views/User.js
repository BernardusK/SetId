import React, { Component } from "react";

import Footer from "../components/Footer";
import Header from "../components/Header";

import { splitUrl } from "../utils/multitool";
import "./User.css";

class User extends Component {
  render() {
    const personal = {
      key: "id",
      name: "Darren Cavell",
      birth: "1998.21.11 Jakarta, Indonesia",
      phone: "+62 813 8796 1938",
      email: "darren_cavell@yahoo.com"
    };
    console.log("match ", this.props);
    console.log(splitUrl(this.props.match.path));
    return (
      <>
        <Header
          title="Profile"
          subtitle="Update your settings and many more!" />
        <main>
          <div className="user-primary">
            <img src={require('../assets/darren.jpeg')} alt="profile" />
            <div>
              <span className="font-bold title">{personal.name}</span>
              <span>{personal.birth}</span>
              <span>{personal.phone}</span>
              <span>{personal.email}</span>
            </div>
          </div>
          <div className="user-biodata">
            <div className="biodata">
              <span></span>
            </div>
          </div>
        </main>
        <Footer
          path={splitUrl(this.props.match.path)} />
      </>
    );
  }
}

export default User;