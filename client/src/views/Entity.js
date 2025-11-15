import React, { Component } from "react";
import NewRegistry from "../contracts/NewRegistry";

import getWeb3 from "../utils/getWeb3";
import Footer from "../components/Footer";
import Header from "../components/Header";

import { splitUrl } from "../utils/multitool";

class Entity extends Component {

  constructor(props) {
    super(props);
    this.state = {
      transferTo: null,
      entityOwner: null,
      entitySubOwner: null,
      entityData: null,
      connectionLists: []

    }
  }

  componentDidMount = async () => {
    const { web3, account, newRegistryContract, history, location } = this.props;
    const entityData = await newRegistryContract.methods.viewEntity(this.props.location.state.entityAddress).call({ from: account })
    const connectedUser = await newRegistryContract.methods.viewConnection(account).call({ from: account })
    this.setState({ connectionLists: connectedUser })
    this.setState({ entityOwner: entityData.owner, entitySubOwner: entityData.subOwner, entityDatas: entityData.data }, () => {
      console.log(this.state.entityOwner)
    })

  }
  //8. Transfer Data
  transferData = async () => {
    const { web3, account, newRegistryContract, history, location } = this.props;
    await newRegistryContract.methods.transferEntity(this.props.location.state.entityAddress, this.state.transferTo).send({from:account})
    await this.props.history.push('/home');
  }


  render() {
    return (
      <div>
        <select value={this.state.transferTo}
          onChange={(e) => this.setState({ transferTo: e.target.value })}>
          {this.state.connectionLists && this.state.connectionLists.map((list) => <option key={list.toString()} value={list.toString()}>
            {list}</option>)}
        </select>
        <button onClick={() => this.transferData()}></button>

        {/* <select>
          {this.state.connectionLists && this.state.connectionLists.map((list) => <option key={list.toString()} value={list.toString()}>
            {list}</option>)}
        </select> */}
        {/* {
//   this.state.entityDatas && this.state.entityDatas.map((entity) => {
//     return (
//       <div key={entity.toString()}>
//         <span >{entity}</span>
//       </div>
//     )
//   })
// }
         */}
        ABCABAC
  </div>
    );
  }
}

export default Entity;