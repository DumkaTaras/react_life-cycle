import React, { Component } from "react";
import Modal from "./Modal/modal";
import "./App.css";


class UserTask extends Component {
  constructor(props) {
    super(props);
    this.state = {
      contactNumber: "",
      contactName: "",
      contact:[]
    };

  }
  componentDidMount() {
    console.log("Component mounted");
    const savedcontactNumber = localStorage.getItem("contactNumber");
    const savedcontactName = localStorage.getItem("contactName");
    if (savedcontactNumber) {
      this.setState({ contactNumber: savedcontactNumber });
    }
    if (savedcontactName) {
      this.setState({ contactName: savedcontactName });
    }
  }
  
  componentDidUpdate(prevProps, prevState) {
    if (prevState.contactNumber !== this.state.contactNumber) {
      localStorage.setItem("contactNumber", this.state.contactNumber);
    }
    if (prevState.contactName !== this.state.contactName) {
      localStorage.setItem("contactName", this.state.contactName);
    }
  }

  handleTaskNumberChange = (event) => {
    this.setState({ contactNumber: event.target.value });
  };

  handleNameChange = (event) => {
    this.setState({ contactName: event.target.value });
  };

  hendlecClick = () =>{
    const contact = localStorage.getItem("contact")
    this.setState({contact: JSON.parse(contact) || []})
    const newContact = {
      contactNumber: this.state.contactNumber,
      contactName: this.state.contactName
    }
    const updatedContact = [...this.state.contact, newContact]
    localStorage.setItem("contact", JSON.stringify(updatedContact))
    this.setState({contact: updatedContact})
    console.log(this.state.contact)
  }

  render() {
    return (
      <div className="contacts">
        <h2>User Task</h2>
        <input
          type="tel"
          placeholder="contact number"
          value={this.state.contactNumber}
          onChange={this.handleTaskNumberChange}
        />
        <br /> 
        <input
          type="text"
          placeholder="contact Name"
          value={this.state.contactName}
          onChange={this.handleNameChange}
        />

        <button onClick={this.hendlecClick}>Add</button>

<h2>Контактна книжка</h2>
        <div className="tasks">
          {this.state.contact.map((contact, index) => (
            <div key={index} className="task">
              <p>Contact Number: {contact.contactNumber}</p>
              <p>Contact Name: {contact.contactName}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

}

export default UserTask;
