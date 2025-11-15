import React, { Component } from "react";

import SidePage from "../components/SidePage";
import Collapsible from "../components/Collapsible";

import "./FAQ.css";

class FAQ extends Component {
  render() {
    return (
      <SidePage
        {...this.props}
        previousLink="/settings"
        header={() => {
          return (
            <>
              <h3 className="title">How can we help you?</h3>
            </>
          )
        }}
        content={() => {
          return (
            <div className="faq">
              <Collapsible
                question="What is SetID?"
                answer={() => {
                  return (
                    <ul>
                      <li>SetID is a platform to simplify the needs of personal data sharing.</li>
                      <li>SetID uses Blockchain technology in order to make sure personal information is originated from credible source (government and trustworthy institutions)</li>
                    </ul>
                  )
                }}/>
              <Collapsible
                question="What is Blockchain?"
                answer={() => {
                  return (
                    <ul>
                      <li>Blockchain is a network that has no central authority. Blockchain is a timestamp series of immutable record of data.</li>
                      <li>Blockchain achieve three main pillars which are Decentralized, Transoarency, and Immutability</li>
                    </ul>
                  )
                }}/>
              <Collapsible
                question="How to use SetID?"
                answer={() => {
                  return (
                    <ul>
                      <li>In order to use SetID all you need is to input several credentials like your Full name, phone and email address</li>
                      <li>We are able to get a connection from a trusted institutions whom we are going to share our data with.</li>
                    </ul>
                  )
                }}/>
            </div>
          )
        }} />
    )
  }
}

export default FAQ;