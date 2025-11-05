import { useActionState, useId, useState } from 'react'
import './App.css'
import './index.css'
import AddUser from './AddUser'
import DisplayUser from './DisplayUser'
import College from './College'
import { SubjectContext } from './ContextData'
import { Navigate, Route, Routes } from 'react-router'
import Home from './Home'
import About from './About'
import NavBar from './NavBar'
import Student from './Student'
import School from './School'
import UserData from './UserData'
import UserDataList from './UserDataList'
import GetApiComponent from './GetApiComponent'
import AddUserApiComponent from './AddUserApiComponent'
import EditUserApiComponent from './EditUserApiComponent'
import TestComponent from './TestComponent'
import { ThemeContext } from './context/CreateContext'
import GrandParent from './context/GrandParent'

function App() {

  function callingParentFunction (data) {
    console.log(data)
    alert(" data coming from child "+data.name+" "+data.pass)
  }
  
  return (
   <>
   <h1>App component</h1>
   <TestComponent handleClickFromParent={callingParentFunction}/>

    <NavBar />
   
    <Routes>
       <Route path="/" element={<Home/>} />
       <Route path="/context" element={<GrandParent/>} />

      <Route path='apilist' element={<GetApiComponent />} />
      <Route path='api' element={<AddUserApiComponent/>} />
      <Route path='edituser/:id' element={<EditUserApiComponent/>} />


   {/* <br/><br/><br/><br/><br/><br/><br/> */}
  
  
   
    <Route path="/user/about" element={<About/>} />
    {/* <Route path="/*" element={<h1>Page not found</h1>} /> */}
    <Route path="/*" element={<h1>Page not found</h1>}/>

    <Route path='/school' element={<School />}>
        <Route index element={<h2>Class One 111</h2>} />  {/* In section we can call a new component as well same with class 2 and class 3 section as well.   */}
        <Route path="class2" element={<h2>Class Two 222</h2>} />
        <Route path="class3" element={<h2>Class Three 333</h2>} />

    </Route> 

    <Route path="/userdata/list?" element={<UserData/>}/>
    <Route path="/userdatalist/:id/:name?" element={<UserDataList/>}/>
</Routes>
   
   </>
  )
}

export default App


/***
 * 
 * 
 * 
 * 
 * 
 *   const [subjects, setSubjects] = useState("English");
  function myFunction() {
    const [myState, setMyState] = useState("Default")
    console.log(" coming from my state => ", myState);
  }
 * 



   <div style={{background:"yellow", padding:"50px"}}>

      <SubjectContext.Provider value={subjects}>
        <select value={subjects} onChange={(event) => setSubjects(event.target.value)}>
          <option value="">Select Subject</option>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
          <option value="marathi">Marathi</option>
          <option value="science">Science</option>
        </select>
        <button onClick={() => setSubjects('')}>Clear</button>
        <h1 >App Context API</h1>
        <College />
      </SubjectContext.Provider>
    </div>



 * 
 *  const [data, action, pending] = useActionState()
    const name = useId();
    const age = useId();
    console.log(name)
    console.log(age)
 * 
 * 
 * 
 * {name}

      <hr/>

      {age}

 *   const [name, setName] = useState("John")
  const [city, setCity] = useState("Pune")
  const [myObject, setMyObject] = useState([
    
    {
      city: "Pune",
      state: "MH"
    },
        {
      city: "mumbai",
      state: "MH"
    }
  ])


  const handleCity = (city) => {
    // myObject.address.city = city
    myObject[myObject.length-1].city=city
    setMyObject([...myObject])
  }



 * 
 *        <input type='text' onChange={(event) => {handleName(event.target.value)}} placeholder='name' /> 


        <input type='text' onChange={(event) => {handleCity(event.target.value)}} placeholder='city' />
        <hr/>



        <hr/>
{myObject.map((item) => (

  <>
  <div>
  <h1>{item.city}</h1>
  <br/>
  <h1>{item.state}</h1>
  </div>
  </>
))}
 * 
 *  const [user, setUser] = useState();
      <AddUser setUser={setUser}/>
      <hr/>
      <DisplayUser user={user}/>
 * 
 * 
 * 
 * 
 * 
 * 
 * derived state 
 * 
 *   const [name, setName] = useState();
  const [names, setNames] = useState([]);
  function handleUser() {
      setNames([...names, name])
  }
  const total = names.length
  const current = names[names.length-1]


        <input type='text' onChange={(event) => setName(event.target.value)} placeholder='name'/>
        <button onClick={handleUser}>user</button>

        <br/>
        <hr/>
        {name}
        <h2>total users: {total}</h2>
        <br/><br/>
        <h2>last user: {current}</h2>
        <hr/>
        {names.map((item, index) => (
            <h2> {item} </h2>
        )
        )}

 * 
 *           <form action={handleFormSubmit}>
            <CustomForm />
          </form>
 * 
function sum() {
  return 10+10;
}

 * 
 * 
function Vehicle() {
  return (
    <>
      <h1>BMW, </h1>
    </>
  )
}

 * <Wrapper>
        <h1>Hello Props</h1>
        </Wrapper>
        <Wrapper name={ogName} colorName="orange"/>
        <Wrapper name={updatedName}/>
 */


        /**
         * 
         * <input type='text' value={value} onChange={(event) => {
          setValue(event.target.value)
        }} placeholder='Enter name'/>

        <h1>{value}</h1>
      
        <br/>
        <button onClick={() => setValue('')}>reset</button>





              <input type='checkbox' onChange={handleSkill} name='js' value="js" id="js"/> 
      <label htmlFor='js'>JavaScript</label>
      <br/>
      <br/>
      <input type='checkbox' onChange={handleSkill} name='java' value="java" id="java"/> 
      <label htmlFor='java'>Java</label>
      <br/>
      <br/>
      <input type='checkbox' onChange={handleSkill} name='python' value="python" id="python"/> 
      <label htmlFor='python'>Python</label>

      <h1>{skill.toString()}</h1>



            <input type="radio" onChange={(event) => setGender(event.target.value)} value={"male"} name='gender' id="male" checked={gender=="male"}/> 
      <label htmlFor='male'>Male</label>
      <br/>
      <input type="radio" onChange={(event) => setGender(event.target.value)} value={"female"} name='gender' id="female" checked={gender=="female"}/> 
      <label htmlFor='female'>Femle</label>

      <h2>{gender}</h2>


      <hr/>
      <h2> Select cars </h2>
      <label for="cars">Choose a car:</label>
      <select defaultValue={"audi"} onChange={(event) => setCars(event.target.value)} name="cars" id="cars">
        <option value="volvo">Volvo</option>
        <option value="saab">Saab</option>
        <option value="mercedes">Mercedes</option>
        <option value="audi">Audi</option>
      </select>
      <br/>
      <h2>{cars}</h2>



      yeh <input ref={myRef} type="text" name="firstname" placeholder='enter first name'/>
      <br/>
      <br/>
      <button onClick={handleRefClick}>check</button>



            <form action="" method='post' onSubmit={handleForm}>

        <input type="text" id="name"  placeholder="name" />

        <button>Submit</button>
      </form>

      <hr/>
            <form action="" method='post' onSubmit={handleFormRef}>

        <input type="text" id="nameref" ref={userRef} placeholder="nameref" />

        <button>Submit</button>
      </form>




      let ogName = "Peter"
  let updatedName = "Venom"
  const [count, setCount] = useState(0)
  const [name, updateName] = useState(ogName)
  const [og, setOg] = useState(true);
   function handleNameProps() {
     if (og) {
       setOg(false)
       updateName("Peter")
        } else {
          setOg(true)
          updateName("Venom")

        }
  }

  const [value, setValue] = useState()
  if (value === 'hello') {
    
  }

  const [skill, setSkill] = useState([])

  function handleSkill(event) {
    if (event.target.checked) {
      setSkill([...skill, event.target.value])
    } else {
      setSkill([...skill.filter((item) => item!=event.target.value)])
    }
  }

  const [gender, setGender] = useState("female")
  const [cars, setCars] = useState("audi")

  const usersData = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com"
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com"
  },
  {
    id: 3,
    firstName: "Alex",
    lastName: "Johnson",
    email: "alex.j@example.com"
  },
  {
    id: 4,
    firstName: "Sarah",
    lastName: "Williams",
    email: "sarah.w@example.com"
  },
  {
    id: 5,
    firstName: "Michael",
    lastName: "Brown",
    email: "mike.brown@example.com"
  }
];

  const [clockColor, selectClockColor] = useState("blue")



  const myRef = useRef(null)
  const handleRefClick = () => {
    console.log("coming from here => ", myRef);
    myRef.current.focus();
    myRef.current.style.color = "red"
  }

  function handleForm(event) {
    event.preventDefault();
    const user = document.querySelector("#name").value;
    console.log(user)

  }
   const userRef = useRef()
  function handleFormRef(event) {
      event.preventDefault();
      console.log("handle for ref")
      const name = userRef.current.value
      console.log(name);
  }

  const display = (name) => {
    console.log(" display " , name);
    alert(" alert in display "+name)
  }

  const disp2 = () => {
    alert (" disp 2 ")
  }
  const checkUserRef = useRef(null)
  const handleCheckRef = () => {
    checkUserRef.current.value = 1000
    console.log("coming here ")
  }

   const  handleFormSubmit = async () => {
    await new Promise(res => setTimeout(res,2000));
    console.log(" on submit  : ");
  }
  
  function CustomForm() {
    const {pending} = useFormStatus()
    console.log("use form  => ", pending)
    return (
      <>
      <input type='text' placeholder='name' />
      <br/>
      <br/> 
      <input type='text' placeholder='age' />
      <br/>
      <br/>
      <button disabled={pending}>{pending ? 'Submiting...' : 'Submit'}</button>
      </>
    );
  }

         */