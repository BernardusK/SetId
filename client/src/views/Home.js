import React, { Component } from "react";
import NewRegistry from "../contracts/NewRegistry";

import Footer from "../components/Footer";
import Header from "../components/Header";
import Badge from "../components/Badge";
import Copyable from "../components/Copyable";
import Message from "../components/Message";
import IconDescriptor from "../components/IconDescriptor";
import Drawer from "../components/Drawer";
import QR from "../components/QR";
import Modal from "../components/Modal";

import getWebsocket from "../utils/getWebsocket";
import { splitUrl, isObjectEmpty, camelCase } from "../utils/multitool";
import "./Home.css"
import Dropdown from "../components/Dropdown";

class Home extends Component {
  constructor(props) {
    super(props);
    this.state = {
      routerState: null,
      tabs: 'connections',
      visibilityQR: false,
      visibilityConnection: false,

      // transfer: null,
      transfer: true,
      // visibilityTransfer: false,
      visibilityTransfer: true,

      visibilityIdentity: false,
      // visibilityIdentity: true,
      pendingEntities: [],

      // request: null,
      request: true,
      // visibilityRequest: false,
      visibilityRequest: true,

      // Modal Message
      message: {
        visible: false,
        text: ""
      },

      ddAccounts: []
    }
    if (props.account && !localStorage.getItem("account")) {
      props.history.push('/')
    }
  }
  componentDidMount = async () => {
    console.log('did mounte')

    // this.ws.onopen = () => {
    //   console.log('Connection established')
    // }
    // this.ws.onmessage = e => {
    //   const data = JSON.parse(e.data);
    //   this.setState({ toggleModal: data.friendRequest });
    //   console.log('Received ' + e.data)
    // }

    // const walletSubscription = new web3.eth.subscribe('logs', {
    //   address: newRegistryContract.address
    // }, (error, result) => {
    //   if(!error)
    //     console.log(result)
    // })

    // console.log('wallet contract')
    // console.log(walletSubscription)

    this.state.ddAccounts = this.props.accounts.map((account, index) => {
      return {
        id: index,
        title: camelCase(account),
        selected: false,
        key: account
      }
    })

    const { web3, account, newRegistryContract, history, location } = this.props;
    console.log(web3)

    window.wsSingleton = new getWebsocket();
    //4. Is User -> confirming an eth wallet address is registered
    //5. CreateUser -> Create User if user hasn't register yet
    //6. View Personal Entity List
    const personalEntityList = await newRegistryContract.methods.getPersonalEntityList(account).call({ from: account });
    //7. View Connection List
    const connectionList = await newRegistryContract.methods.viewConnection(account).call({ from: account });
    console.log(personalEntityList)
    this.setState({ personalEntityLists: personalEntityList, connectionLists: connectionList })
    // walletSubscription.unsubscribe((error, success) => {
    //   if(success)
    //     console.log('Successfuly Unsubscribe!')
    //   if(error)
    //     console.log(error)
    // })

    window.wsSingleton = new getWebsocket();
    
    if(location && location.state && !isObjectEmpty(location.state)) {
      this.setState({ routerState: location.state }, () => {
        const { routerState } = this.state;
        this.toggleMessage("QR Code Send Successfully")
        window.wsSingleton.clientPromise
          .then(wsClient => {
            const data = {
              type: 'scan_qr',
              target: routerState.data.text,
              source: account
            }
            wsClient.send(JSON.stringify(data))
          })
          .catch(error => alert(error))
        setTimeout(() => {
          console.log('tiumeout')
          this.setState({ routerState: null });
          this.toggleMessage("")
          history.replace({
            pathname: location.pathname,
            state: {}
          });
        }, 1000);
      });
    }
  }
  componentWillUnmount() {
    console.log('unmount')
  }
  toggleQr() {
    const { account } = this.props;
    this.setState(prevState => ({
      visibilityQR: !prevState.visibilityQR
    }))
    if (window.wsSingleton) {
      window.wsSingleton.clientPromise
        .then(wsClient => {
          const data = {
            type: 'preview_qr',
            source: account
          }
          wsClient.send(JSON.stringify(data));
          wsClient.onmessage = e => {
            const data = JSON.parse(e.data);
            if(data.friendRequest) {
              this.setState({
                connection: {
                  from: data.address,
                  to: account
                },
                visibilityConnection: data.friendRequest,
                visibilityQR: false
              })
            }
          }
          console.log('sended')
        })
        .catch(error => alert(error))
    }
  }
  toggleConnection() {
    this.setState(prevState => ({
      ...prevState,
      visibilityConnection: !prevState.visibilityConnection
    }))
  }
  toggleIdentity() {
    this.setState(prevState => ({
      ...prevState,
      visibilityIdentity: !prevState.visibilityIdentity
    }))
  }
  toggleTransfer() {
    this.setState(prevState => ({
      ...prevState,
      visibilityTransfer: !prevState.visibilityTransfer
    }))
  }
  toggleRequest() {
    this.setState(prevState => ({
      ...prevState,
      visibilityRequest: !prevState.visibilityRequest
    }))
  }
  //1. Create Entity
  createEntity = async (dataAddress) => {
    const { web3, account, newRegistryContract } = this.props;
    const a = await newRegistryContract.methods.createVirtualEntity("0x706747400000000000000000000000000000000000000000000000000000000").send({ from: account });
    // const a = await newRegistryContract.methods.createVirtualEntity(dataAddress).send({ from: account });
    console.log(a)
    const regiss = newRegistryContract.events.entityAdded()
    console.log(regiss)
  }
  //2. View Entity
  viewEntity = async (e) => {

    // const singleEntity = await   newRegistryContract.methods.viewEntity("0x780FbaA34A97d835f91D0723b69a3B1100b3A0d1").call({from: account})
    // console.log(singleEntity)
    await this.props.history.push({
      pathname: '/entity',
      state: { entityAddress: e }
    });
  }
  //3. Add Connection
  confirmConnection = async (from, to) => {
    const { web3, account, newRegistryContract } = this.props;
    newRegistryContract.methods.confirmConnection(from, to).send({ from: account })
      .on('receipt', function(receipt){
        const response = receipt.events.connectionStatus.returnValues;
        const { result } = response;
        if(result) {

        }
      })

    // const walletSubscription = new web3.eth.subscribe('logs', {
    //   address: newRegistryContract.address
    // }, (error, result) => {
    //   if(!error)
    //     console.log(result)
    // })
  }
  //9. View Pending Entities
  viewPendingEntities = async () =>{
    const { account, newRegistryContract } = this.props;
    const pendingEntity = await newRegistryContract.methods.viewPendingEntities().call({from:account})
    this.setState({pendingEntities: pendingEntity})
  }

  toggleSelected = (id, key) => {
    console.log(id, key, this.state)
    console.log(this.state['ddAccounts'][id])
    let temp = this.state['ddAccounts']
    temp[id].selected = !temp[id].selected
    this.setState(prevState => ({
      ...prevState,
      ddAccounts: temp
    }))
  }

  toggleMessage(text) {
    this.setState(prevState => ({
      message: {
        visible: !prevState.message.visible,
        text
      }
    }), () => {
      console.log(this.state)
    })
  }

  showQr() {
    const { visibilityQR, message } = this.state;
    const { account } = this.props;
    return (
      <>
        {
          message.visible ? (
            <Message
              text={message.text} />
          ) : ""
        }
        {
          account ? (
            <Drawer
              visibility={visibilityQR}
              menus={[
                {
                  key: "close",
                  img_url: require("../assets/times-solid.svg"),
                  img_alt: "close",
                  path: "/dashboard",
                  text_caption: "Close"
                },
                {
                  key: "scan",
                  img_url: require("../assets/qrcode-solid.svg"),
                  img_alt: "scan",
                  path: "/scan",
                  text_caption: "Scan"
                }
              ]}
              toggle={() => this.toggleQr()}
              render={() => {
                return (
                  <div className="qr-card">
                    <div className="qr-brand">
                      <span>SetId</span>
                      <p>Enjoy the simplicity to connect with peers by scanning this QR Code.</p>
                    </div>
                    <div className="qr-core">
                      <QR address={account} />
                    </div>
                  </div>
                )
              }} />
          ) : ""
        }
      </>
    )
  }
  userReceive() {
    const { transfer, visibilityTransfer } = this.state;
    return (
      transfer ? (
        <Drawer
          visibility={visibilityTransfer}
          menus={[
            {
              key: "close",
              img_url: require("../assets/times-solid.svg"),
              img_alt: "close",
              path: "/dashboard",
              text_caption: "Close"
            },
            {
              key: "approve",
              img_url: require("../assets/check-solid.svg"),
              img_alt: "approve",
              path: "/dashboard",
              onClick: () => {
                // Panggil Approve Indentity Transfer
                console.log('asdasdas')
              },
              text_caption: "Approve"
            }
          ]}
          toggle={() => this.toggleTransfer()}
          render={() => {
            return (
              <div className="transfer-card">
                <div className="transfer-brand">
                  <span>Transfer Entity Requested</span>
                  <p>The requested details as follow:</p>
                </div>
                <div className="transfer-core">
                  <ul>
                    <li>Date of Birth</li>
                    <li>GPA</li>
                    <li>Latest Education</li>
                  </ul>
                </div>
              </div>
            )
          }}
          />
      ) : ""
    )
  }
  institutionalRequest() {
    const { request, visibilityRequest } = this.state;
    return (
      request ? (
        <Drawer
          visibility={visibilityRequest}
          menus={[
            {
              key: "close",
              img_url: require("../assets/times-solid.svg"),
              img_alt: "close",
              path: "/dashboard",
              text_caption: "Close"
            },
            {
              key: "send",
              img_url: require("../assets/paper-plane-solid.svg"),
              img_alt: "send",
              path: "/dashboard",
              onClick: () => {
                // Panggil Approve Indentity Transfer
                console.log('asdasdas')
              },
              text_caption: "Send"
            }
          ]}
          toggle={() => this.toggleRequest()}
          render={() => {
            return (
              <div className="transfer-card">
                <div className="transfer-brand">
                  <span>Select Identity for Entity Requested</span>
                  <p>Please select the account!</p>
                </div>
                <div className="transfer-core">
                  <Dropdown 
                    titleHelper="Account"
                    title="Select accounts"
                    list={this.state.ddAccounts}
                    toggleItem={this.toggleSelected}
                  />
                </div>
              </div>
            )
          }}
          />
      ) : ""
    )
  }
  identity() {
    const { visibilityIdentity } = this.state;
    return (
      visibilityIdentity ? (
        <Modal
          toggleModal={() => this.toggleIdentity()}
          render={() => {
            return (
              <div className="identity">
                <div className="header">
                  <div className="subtitle">0x4a82253f819b4996d363ca717b5b2e0f7592c2b7</div>
                  <div className="title">KTP</div>
                </div>
                <div className="body">
                  <img src={require('../assets/darren-ktp.jpeg')} alt="ktp" />
                  <div>
                    <pre>{JSON.stringify({"nama": "KTP", "image": "bufferblababal"}, null, 2) }</pre>
                  </div>
                </div>
              </div>
            )
          }} />
      ) : ""
    )
  }
  connection() {
    const { account } = this.props;
    const { visibilityConnection } = this.state;
    return (
      visibilityConnection ? (
        <Modal
          toggleModal={() => this.toggleConnection()}
          render={() => {
            return (
              <div className="connection">
                <div className="header">
                  <div className="subtitle">You has received a new connection!</div>
                  <div className="title">Darren Cavell wants to connect with you...</div>
                </div>
                <div className="body">
                  <img className="profile" src={require('../assets/darren.jpeg')} alt="profile" />
                  <img className="arrow" src={require('../assets/chevron-right-solid.svg')} alt="arrow" />
                  <img className="profile" src={require('../assets/darren.jpeg')} alt="profile" />
                </div>
                <div className="footer">
                  <button onClick={() => this.toggleConnection()} className="reject">Deny</button>
                  <button onClick={() => {
                    const { connection: { from, to }} = this.state;
                    this.confirmConnection(from, to);
                  }} className="approve">Connect</button>
                </div>
              </div>
            )
          }} />
      ) : ""
    )
  }

  render() {
    const { account } = this.props;

    const accounts = [
      {
        key: "edit_profile",
        className: "account-vertical",
        title: "Edit Profile",
        subtitle: "Edit existing information",
        onClick: () => {
          this.props.history.push('/form');
        }
      },
      {
        key: "birth",
        img_url: require('../assets/birthday-cake-solid.svg'),
        background_color: "rgb(238, 111, 45)",
        className: "account-vertical",
        title: "Date of Birth",
        subtitle: "21 November 1998"
      },
      {
        key: "phone",
        img_url: require('../assets/mobile-alt-solid.svg'),
        background_color: "rgb(246, 205, 91)",
        className: "account-vertical",
        title: "Phone",
        subtitle: "+62 813 8796 1938"
      },
      {
        key: "email",
        img_url: require('../assets/envelope-solid.svg'),
        className: "account-vertical",
        background_color: "rgb(71, 46, 137)",
        title: "Email",
        subtitle: "darren_cavell@yahoo.com"
      }
    ];
    const personal = {
      key: "id",
      img_url: require('../assets/id-card-regular.svg'),
      className: "account-horizontal",
      title: "SetID",
      subtitle: account
    };
    const connections = [
      {
        key: 1,
        img_url: require('../assets/id-badge-regular.svg'),
        img_alt: "identity",
        name: 'Bernardus Kurnia',
        timestamp: '2019.08.28',
        rating: 97
      },
      {
        key: 2,
        img_url: require('../assets/id-badge-regular.svg'),
        img_alt: "identity",
        name: 'John Doe',
        timestamp: '2019.08.28',
        rating: 97
      },
      {
        key: 3,
        img_url: require('../assets/id-badge-regular.svg'),
        img_alt: "identity",
        name: 'Kevin Tigravictor',
        timestamp: '2019.08.28',
        rating: 97
      }
    ];
    const availables = [
      {
        key: 1,
        img_url: require('../assets/id-badge-regular.svg'),
        img_alt: "identity",
        name: 'Haryanto Wang',
        timestamp: '2019.08.28',
        rating: 97
      }
    ];
    const showQr = {
      key: "showQr",
      img_url: require("../assets/qrcode-solid.svg"),
      img_alt: "showQr",
      path: "/dashboard",
      text_caption: "Show QR",
      isMenuHighlighted: false
    }
    const { routerState, visibilityConnection, visibilityQR, transfer, visibilityTransfer, visibilityIdentity, pendingEntities, request, visibilityRequest } = this.state;
    return (
      <>
        { this.showQr() }
        { this.userReceive() }
        { this.institutionalRequest() }
        { this.identity() }
        { this.connection() }
        <Header
          title="Hello Darren"
          subtitle="How's your day today?"
          render={() => {
            return (
              <IconDescriptor
                key={showQr.key}
                data={showQr}
                onClick={() => this.toggleQr()} />
            )
          }} />
        <main>
          <div className="account-primary">
            <div className={`account ${personal.className}`}>
              <img src={personal.img_url} alt={personal.key} />
              <div>
                <span className="font-bold title">{personal.title}</span>
                <Copyable
                  clip
                  text={account} />
              </div>
            </div>
          </div>
          <div className="account-details">
            {
              this.state.personalEntityLists && this.state.personalEntityLists.map((entityList) => {
                return (
                  <div className={`account account-vertical`} style={{ "backgroundColor": "rgb(246, 205, 91)" }} key={entityList.toString()}>
                    <span onClick={() => this.toggleIdentity()}>{entityList}</span>
                  </div>
                )
              })
            }
          </div>
          <div className="connections">
            <div className="title">
              <span onClick={() => this.createEntity()}>Add Entity</span>
              <span onClick={() => this.setState({ tabs: 'pendingEntities' })}>Connections</span>
              <span onClick={() => this.setState({ tabs: 'transactions' })}>Transactions</span>
            </div>
            <div className="lists">
              {
                //9. View Pending Entities
                this.state.tabs === 'pendingEntities' ? (
                  pendingEntities.map(entity => {
                    return (
                      <div className="list-item" key={entity.toString()}>
                        <Badge
                          shape="round"/>
                        <div>
                          <div className="item-rating">
                            <span className="name font-bold">{entity}</span>
                          </div>
                        </div>
                      </div>
                    )
                  })
                ) : (
                  availables.map(available => {
                    return (
                      <div className="list-item" key={available.key}>
                        <Badge
                          shape="round"
                          icon={() => (<img src={available.img_url} alt={available.img_alt} />)} />
                        <div>
                          <div className="item-rating">
                            <span className="name font-bold">{available.name}</span>
                            <Badge
                              text="Send"
                              onClick={() => {
                                this.toggleTransfer()
                              }} />
                          </div>
                          <span>{available.timestamp}</span>
                        </div>
                      </div>
                    )
                  })
                )
              }
            </div>
          </div>
        </main>
        <Footer
          path={splitUrl(this.props.match.path)} />
      </>
    )
  }
}

export default Home;