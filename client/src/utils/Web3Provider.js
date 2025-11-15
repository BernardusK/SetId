import React, { Component } from "react";
import getWeb3 from "./getWeb3";

import NewRegistry from "../contracts/NewRegistry";

export const Web3Context = React.createContext();

class Web3Provider extends Component {
  constructor() {
    super();
    this.state = {
      web3: null,
      account: null,
      accounts: null,
      networkId: null,
      newRegistryContract: null,
      dispatch: (data) => this.dispatch(data),
      updateAccount: (account) => this.updateAccount(account)
    }
  }
  dispatch(data) {
    this.setState(prevState => ({
      ...prevState,
      ...data
    }))
  }
  async componentDidMount() {
    const web3 = await getWeb3();
    const accounts = await web3.eth.getAccounts()
    const account = localStorage.getItem("account") ? localStorage.getItem("account") : "0x0000000000000000000000000000000000000000"
    const networkId = await web3.eth.net.getId();
    const deployedNetwork = NewRegistry.networks[networkId];
    const newRegistryContract = new web3.eth.Contract(NewRegistry.abi, deployedNetwork && deployedNetwork.address);
    this.setState({ web3, account, accounts, networkId, deployedNetwork, newRegistryContract });
  }
  render() {
    const { children } = this.props;
    return <Web3Context.Provider value={this.state}>{children}</Web3Context.Provider>
  }
}

export default Web3Provider;