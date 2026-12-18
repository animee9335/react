import { createRoot } from 'react-dom/client'
import Product from './Product'
import MultiInputSample3 from './MultiInputSample3'
import MultiInputSample3_1 from './MultiInputSample3_1'
import MultiInputSample4 from './MultiInputSample4'

createRoot(document.getElementById('root')).render(<MultiInputSample3_1 />)

function App3() {

  let user = {
    username: "test",
    password: "1234",
    name: "테스트",
  }

  user = {
    ...user,
    username: "test1234",
  }

  user = {
    ...user,
    [e.target.name]: e.target.value
  }

  return <></>

  function App4() {

    let nums = [10, 20, 30, 40];

    nums = nums.map(n => {
      if (n === 20) {
        return 50;
      }
      return n;
    })

    return <></>
  }
}

