import React, { Component } from 'react'

export default class About extends Component {
    state = {
        age: 18
    };

    AgeChange = () => {
        this.setState({
            age: this.state.age + 1
        });
    };

    



    render() {

        return (
            <div className='About'>
                <h4>About NewsMonkey</h4>
                <div className="container">

                    <p>Welcome to NewsMonkey ! <br />This website was developed by SC World you can get daily news on this website which is totaly free of coast <b>&copy;SCW</b></p>
                </div>


            </div>
        )
    }
}
