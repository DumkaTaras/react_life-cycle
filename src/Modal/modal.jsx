import React,{Component} from "react";
import "./modal.css"

class Modal extends Component{
    constructor(props) {
        super(props);
        this.state = {
            openModal: "close",
        };
    }

    componentDidMount(){
        const openModal = localStorage.getItem("openModal");
        if (openModal) {
            this.setState({ openModal: JSON.parse(openModal) });
        }
    }
    componentDidUpdate(prevProps, prevState) {
        if (prevState.openModal !== this.state.openModal) {
            localStorage.setItem("openModal", JSON.stringify(this.state.openModal));
        }
    }
    handleOpenModal = () => {
        this.setState({ openModal: "open" });
    };
    handleCloseModal = () => {
        this.setState({ openModal: "close" });
    };
    render(){
        let modalClass = this.state.openModal;
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                this.handleCloseModal();
            }
        });
        return(
            <div className="container">
                <h1>Modal</h1>
                <button className="openModal" onClick={this.handleOpenModal}>Open</button>
                    <div className={`modal-${modalClass}`}>
                        <div className="modal-content">
                            <span className="close" onClick={this.handleCloseModal}>&times;</span>
                            <h2>Hello React!</h2>
                        </div>
                    </div>
            </div>
        );
    }
}

export default Modal;