import About from "./About"
import Contact from "./Contact"

const App = () => {

  let fn = () => {
    console.log("hello ji hell.....")
  }
  return (
    <>
    <h1>Hello JJi</h1>
    {About()}
    <Contact width="200" data="iidloilo" figure="square" chacha={fn} />
    </>
  )
}

export default App