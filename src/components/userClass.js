import React from "react";

class UserClass extends React.Component {

    constructor(props) {
        super(props);

        //creating state variable
        this.state= {
            count: 0,
        };
    }

    render () {
        return (
            <div className="m-4 p-4 bg-gray-100 rounded-lg">
                <h1>Count: {this.state.count}</h1>
                <button className="px-4 py-2 bg-amber-100 m-4 rounded-lg" 
                    onClick={() => {
                        this.setState ({
                            count: this.state.count + 1,
                        });
                    }}> 
                    Increase count 
                </button> 
                <h2>Name: {this.props.name}</h2>
                <h3>Location: {this.props.location}</h3>
                <h4>Contact: 9876543210 </h4>
            </div>
        );
    }
}

export default UserClass;