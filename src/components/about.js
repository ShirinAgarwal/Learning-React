import User from "./user";
import UserClass from "./userClass";

const About =() => {
    return (
        <div>
            <h1>About</h1>
            <br/>
            <h2> Welcome to my food app..</h2>
            <br/>
            <h3>Please don't actually try to order from here</h3>
            <br/>
            <User name={"Shirin Ag (function)"}/>

            <UserClass name={"Shirin Agarwal(class)"} location={"Noida class"}/>
        </div>
    );
};

export default About;