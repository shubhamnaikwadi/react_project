const heading = React.createElement(
    "div",
    {id: "heading", xyz:'abc'},
    "Hello, World from React!"
);

console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);