import React, { Component } from "react";
import { BrowserRouter, Switch, Route } from "react-router-dom";
import getWeb3 from "./utils/getWeb3";

import Web3Provider, { Web3Context } from "./utils/Web3Provider";

import Home from "./views/Home.js";
import Settings from "./views/Settings.js";
import Scan from "./views/Scan.js";
import Introduction from "./views/Introduction.js";
import Form from "./views/Form.js";
import FAQ from "./views/FAQ.js";
import Entity from "./views/Entity.js";

class App extends Component {
  render() {
    return (
      <Web3Provider>
        <Web3Context.Consumer>
          {state => state.web3 === null ? "" : (
            <BrowserRouter>
              <Switch>
                <Route exact
                  path="/"
                  render={(props) => <Introduction {...props} {...state} />} />
                <Route
                  path="/dashboard"
                  render={(props) => <Home {...props} {...state} />} />
                <Route
                  path="/faq"
                  component={FAQ} />
                <Route
                  path="/form"
                  component={Form} />
                <Route
                  path="/scan"
                  component={Scan} />
                <Route
                  path="/settings"
                  component={Settings} />
                <Route
                  path="/entity"
                  render={(props) => <Entity {...props} {...state} />} />
              </Switch>
            </BrowserRouter>
          )
          }
        </Web3Context.Consumer>
      </Web3Provider>
    );
  }
}

export default App;
