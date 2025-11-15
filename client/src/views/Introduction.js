import React, { Component } from "react";

import Button from "../components/Button";

import "./Introduction.css";

class Introduction extends Component {
  constructor(props) {
    super(props);
    this.state = {
      FPS: 30,
      touches: null,
      index: 0,
      forces: 0,
      x: 0,
      initial: 0,
      terminal: 0,
      requestAnimation: null,
      animationFrame: 0,
      children: 0,
      transition: {
        'bounce-out': (k, a = 2.75, b = 1.5) => {
          return 1 - Math.pow(1 - k, a) * Math.abs(Math.cos(Math.pow(k, b) * 3.5 * Math.PI))
        }
      }
    }
    this.container = React.createRef();

    if(props.account && localStorage.getItem("account")) {
      props.history.push('/dashboard')
    }
  }
  async triggerTransition(index) {
    await this.setState(prevState => ({ index, initial: index - 1, terminal: index, animationFrame: Math.round(.5 * prevState.FPS) }));
    await this.animate();
  }
  renderBullets() {
    const { children, index } = this.state;
    let bullets = [];
    for(let i = 0; i < children; i++) {
      const color = index  === i ? "color" : "";
      bullets.push(
        <span
          key={`bullet-${i}`}
          className={`bullet ${color}`}
          onClick={() => this.triggerTransition(i)}>●</span>
      );
    }
    return bullets;
  }
  async componentDidMount() {
    const children = this.container.current.childElementCount;
    this.container.current.style.setProperty('--n', children );

    this.setState({ children });
  }
  stopAnimation() {
    const { requestAnimation } = this.state;
    cancelAnimationFrame(requestAnimation);
    this.setState({ requestAnimation: null });
  }
  async animate(currentFrame = 0) {
    const { initial, terminal, transition, animationFrame } = this.state;
    
    if(!isNaN(currentFrame / animationFrame))
      await this.container.current.style.setProperty('--i', initial + (terminal - initial) * transition['bounce-out'](currentFrame / animationFrame));

    if (currentFrame === animationFrame) {
      this.stopAnimation();
      return;
    }

    this.setState({ requestAnimation: requestAnimationFrame(this.animate.bind(this, ++currentFrame))});
  }
  calculateScreen() { return window.innerWidth; }
  calculateMovement(e) { return e.changedTouches ? e.changedTouches[0] : e; }
  onTouchStart(e) {
    e.persist();
    this.setState({ touches: true, x: this.calculateMovement(e).clientX });
  }
  onTouchMove(e) {
    e.persist();
    const { touches, index, x } = this.state;
    if (touches) {
      let movementX = this.calculateMovement(e).clientX - x;
      let forces = (movementX / this.calculateScreen()).toFixed(2);
      this.setState({ forces });
      if (forces)
        this.container.current.style.setProperty('--i', index - forces);
    }
  }
  async onTouchEnd(e) {
    e.persist();
    const { touches, x, index, children, FPS } = this.state;
    if (touches) {
      let movementX = this.calculateMovement(e).clientX - x;
      let direction = Math.sign(movementX);
      let forces = (direction * movementX / this.calculateScreen()).toFixed(2);

      await this.setState({ initial: index - (direction * forces) });

      if ((index > 0 || direction < 0) && (index < children - 1 || direction > 0) && forces > .2) {
        forces = 1 - forces;
        await this.setState(prevState => ({ index: prevState.index - direction, forces }));
      }
     
      await this.setState(prevState => ({ terminal: prevState.index, animationFrame: Math.round(forces * FPS) }));
      await this.animate();
      await this.setState({ x: null, touches: false });
    }
  }
  async register() {
    const { account, accounts, web3, newRegistryContract, dispatch } = this.props;
    // await web3.eth.personal.unlockAccount(accounts[1], "pass1234", 50000);
    console.log(account)
    console.log(newRegistryContract)
    const isUserExists = await newRegistryContract.methods.isUser(accounts[1]).call({ from: accounts[1] });
    console.log(isUserExists)
    if(!isUserExists) {
      const response = await newRegistryContract.methods.createUser().call({ from: accounts[1] });
      // await web3.eth.personal.unlockAccount(accounts[1], "123");
      // newRegistryContract.once("entityAdded", function(error, event){ console.log(error, event); })

      // const newRegistryContractSubscription = new web3.eth.subscribe('logs', {
      //   address: newRegistryContract.address
      // }, (error, result) => {
      //   if(!error)
      //     console.log(result)
      // })
      // console.log('newRegistryContract contract')
      // console.log(newRegistryContractSubscription)
      // newRegistryContractSubscription.unsubscribe((error, success) => {
      //   if(success)
      //     console.log('Successfuly Unsubscribe!')
      //   if(error)
      //     console.log(error)
      // })
      
      // const createEntityEvent = newRegistryContract.events.entityAdded();
      // console.log(createEntityEvent)

      // const createEntityEvent = newRegistryContract.events.entityAdded(function (error, event) {
      //     console.log(error, event)
      // })
      // .on('data', function(event){
      //     console.log('dat', event); // same results as the optional callback above
      // })
      // .on('changed', function(event){
      //     // remove event from local database
      // })
      // .on('error', console.error);

      // console.log(newRegistryContract)
      // newRegistryContract.events.entityAdded.watch(function (err, res) {
      //   if (!err) {
      //       console.log(res.args.result); // prints 6
      //   }
      // });

    }

      // const createEntityEvent = newRegistryContract.events.entityAdded(function (error, event) {
      //     console.log(error, event)
      // })
      // .on('data', function(event){
      //     console.log('dat', event); // same results as the optional callback above
      // })
      // .on('changed', function(event){
      //     // remove event from local database
      // })
      // .on('error', console.error);

      // console.log(newRegistryContract)
      // newRegistryContract.events.entityAdded.watch(function (err, res) {
      //   if (!err) {
      //       console.log(res.args.result); // prints 6
      //   }
      // });

    await dispatch({ account: accounts[1] });
    await localStorage.setItem("account", accounts[1]);
    await this.props.history.push('/dashboard');
  }
  render() {
    return (
      <div className="introduction">
        <div
          className="container"
          ref={this.container}
          onMouseDown={e => this.onTouchStart(e)}
          onMouseMove={e => this.onTouchMove(e)}
          onMouseUp={e => this.onTouchEnd(e)}
          onTouchStart={e => this.onTouchStart(e)}
          onTouchMove={e => this.onTouchMove(e)}
          onTouchEnd={e => this.onTouchEnd(e)}>
            <div className="page page1">
              <h3 className="title">Credible Document</h3>
              <img className="image" src={require('../assets/document.svg')} alt="document" />
              <p className="subtitle">Ease document management system with credible sources...</p>
            </div>
            <div className="page page2">
              <h3 className="title">Digital Identity</h3>
              <img className="image" src={require('../assets/identity.svg')} alt="document" />
              <p className="subtitle">A dedicated new way to verify you on the internet...</p>
            </div>
            <div className="page page3">
              <h3 className="title">Smart Contract</h3>
              <img className="image" src={require('../assets/smart-contract.svg')} alt="document" />
              <p className="subtitle">No central authorities, only a computer program that control...</p>
            </div>
            <div className="page page4">
              <h3 className="title">Let's Get Started</h3>
              <img className="image" src={require('../assets/explore.svg')} alt="document" />
              <p className="subtitle">Explore our app and feel something new...</p>
              <Button
                style={{width: '80%',marginTop: 15, border: 0}}
                render={() => {
                  return (
                    <span onClick={() => this.register()}>Register Now</span>
                  )}
                }/>
            </div>
        </div>
        <div className="bullets">{this.renderBullets()}</div>
      </div>
    )
  }
}

export default Introduction;
