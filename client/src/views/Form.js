import React, { Component } from "react";

import InputField from "../components/InputField";
import Button from "../components/Button";
import SidePage from "../components/SidePage";

import "./Form.css";

class Form extends Component {
  render() {
    return (
      <SidePage
        {...this.props}
        previousLink="/dashboard"
        header={() => {
          return (
            <>
              <img src={require('../assets/personal.svg')} className="icon" alt="personal" />
              <h3 className="title">You are one step away to your account</h3>
              <span className="subtitle">We need you to complete this to verify your identity</span>
            </>
          )
        }}
        content={() => {
          return (
            <div className="form--personal">
              <div className="form__title">
                <h1>Personal Detail</h1>
                <hr />
              </div>
              <InputField
                style={{marginTop: 15}}
                label="Name"
                column />
              <InputField
                style={{marginTop: 15}}
                label="Email"
                column />
              <InputField
                style={{marginTop: 15}}
                label="Phone"
                column />
              <Button
                style={{marginTop: 15}}
                render={() => {
                  return (
                    <span>SUBMIT</span>
                  )}
                }/>
            </div>
          )
        }} />
    )
  }
}

export default Form;