import {app} from './app.js'

console.log("Hello")


// console.log(ReactDOM)

let h1D = document.createElement('h1')

// let h1R = React.createElement('h1', {
//         id: "oye",
//         class: "rio"
//     },
//     React.createElement("span", {}, "hey")
// )

// console.log(h1R)


// iss tarah ka layout ban na hai.....................
// <div>
//     <h1>hey</h1>
//     <h1>bye</h1>
// </div>

let ui = React.createElement('div', {}, [
    React.createElement('h1', {}, "hey"),
    React.createElement('h1', {}, "bye")
])

// console.log(ui)
ReactDOM.createRoot(document.getElementById('root')).render(app())