const User= (props) => {
    return (
        <div className="m-4 p-4 bg-gray-100 rounded-lg">
            <h2>Name: {props.name}</h2>
            <h3>Location: Noida</h3>
            <h4>Contact: 9876543210 </h4>
        </div>
    );
};

export default User;