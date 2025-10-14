# Namaste React

React.createElement => creates object
when we render it, it becomes html element
const heading=React.createElement("h1", {id:"heading"}, "Namaste React");

JSX=> babel transpiles it to React.createElement => ReactElement-JS Object => HTML Element (render)



# React component:
Class Based Component- old
it is a class, that has a render method, that returns a piece of jsx.

Functional Component- new
A function that *returns* a jsx code is a functional component

//React element
const Title= () => (
    <h1 className="head" tabIndex="5">
        Namaste React using JSX
    </h1>
);

//React functional component
const HeadingComponent= () => (
    <div id="container"> 
    <Title/>
        <h1 className="heading"> Namaste React Func comp</h1>
    </div>
);


# Props 
Arguments to a function

# Conflict driven UI
UI is driven by a conflict
driven by data--- eg. diff plcaes, different offers
managed by backend

# always use keys
not using keys (not acceptable) <<< using index (as keys) <<< using unique ID (best practice)

# two types of export-

1. default export/ import-
    export default Component;
    import Component from "path";

2. named export/import- (when one file is exporting multiple things)
    export const Component(LOGO_URL);
    import {LOGO_URL} from "../path";

# React Hooks
(Normal JS utility functions) 
-useState()- superpowerful state variables
[it returns an array]
-useEffect()


Reconcilation Algorithm (React Fiber)
whenever you make a container (component) , its deatils are stored inside the virtual DOM
Virtual DOM is a representation of the *actual DOM* i.e. (
    <div>
        <div>
            <img> )

React does efficient DOM manipulation


=> Monolithic Architecture
=> Microservice Architecture (different languages used for different sections/ features of an app)


# when do we make an API Call ? 
ans.- there are two ways

1) as soon as the app page loads => call the API -=> as soon as the data comes, render the UI

2) as soon as the page loads => render the UI quickly => now make an API call, and when it responds => render it again

*we always use the second approach in React, for better user-experience.*


# The use effect callback function is called after the component is rendered.
useEffect(() => {
    console.log("useEffect Called");
}, []);


# (read concept of fetch API, async, await)
const fetchData async () => {
    const data= await fetch (
        "api link"
    );
    const json= await data.json();
    console.log(json);
};

# optional chaining

# conditional rendering 
(rendering/returning on the basis of conditions)

# shimmer UI

# CORS policy

# promise- 
object that returns only two types of states...either {promise fulfills(then) or rejects(catch) } finally

# why is react fast?
because of react fiber & the reconcilation algorithm- which finds out the difference btw two virtual DOMs and updates the DOM only that is required, and only that portion that is required to change.

# map, filter, reduce


# hook- 
it is just a utility using which we can use the features provided by react

# use state hook
-it is used to create local state variables inside functional components
-never create it outside a component or inside if-else

# 2 types Routing in web apps
-Client side routing (not making any network calls- as all the components are already loaded in our app (exceptt the api))

-server side routing (when network call is made, it fetches the data and refreshes the whole page) 

# component did mount
it is used to make an API call


//chunking
//code splitting
//dynamic bundling
//lazy loading
//on demand loading
//dynamix import
(To break down your app into smaller, logical chunks

# lazy loading, suspense

# TIME TO STYLEEEEEE
-SASS
-SCSS
-Material UI
-Bootstrap
-Chakra UI
-Ant design

# higher order component
we pass in some component, ENHANCE IT, and give it back!

# Redux
different library altogether, offers state management

when we click some button, it dispatches an action- which calls a reducer function- which updates the slice of our redux store

to read data from slice- we use a selector(subscribing to the store)

# Redux toolkit
-Install @reduxjs/toolkit and react-redux
-Build our store
-Coonect our store to our app
-Slice (cartSlice)
-dispatch (action)
-Selector
