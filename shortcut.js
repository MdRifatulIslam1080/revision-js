const isActive = true;

const showUser = () => console.log("show user green");
const hideUser = () => console.log("Hide user");

// isActive ? showUser() : hideUser();

isActive && showUser();
isActive || hideUser();
