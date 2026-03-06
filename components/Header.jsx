import React, { Component } from 'react'

export class Header extends Component {
    render() {
        return (
            <div>
                <nav className="navbar navbar-expand-lg" style={{backgroundColor:"#6761a3"}}>
                    <div className="container-fluid">

                        <select className="form-select form-select-lg " aria-label=".form-select-lg example" name='selectCoin'
                            style={{ width: "fit-content" }} onChange={this.props.handle_Submit}>
                            <option value="bitcoin">Select Coin</option>
                            <option value="avalanche">Avalanche </option>
                            <option value="binancecoin">Binance </option>
                            <option value="bitcoin">Bitcoin  </option>
                            <option value="cardano">Cardano </option>
                            <option value="decentraland">Decentraland </option>
                            <option value="dogecoin">Dogecoin </option>
                            <option value="ethereum">Ethereum </option>
                            <option value="ripple">Ripple </option>
                            <option value="solana">Solana </option>
                            <option value="tether">Tether </option>
                        </select>

                        <a className="navbar-brand d-flex ml-auto display-2 text-dark fs-2 fw-bold text-uppercase "
                            style={{ fontFamily: 'NHaasGroteskDSPro-65Md', color:'white'}} href="/">Crypto 
                            </a>

                    </div>
                </nav>
            </div>
        )
    }
}

export default Header