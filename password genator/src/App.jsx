import { useState,useCallback,useEffect,useRef} from 'react'



function App() {
  const [length,setLength]=useState(10)
  const [number,setnumber]=useState(false)
  const [character,setCharacter]=useState(false)
  const [password,setPassword]=useState("jakjdjba")
 const passwordRef=useRef(null)
  const passwordGenrator=useCallback(()=>{
  let pass=""
  let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
  if(number) str+='0123456789'
  if(character) str+='@#$%^&*()@&#'
  for(let i=0;i<length;i++){
    let char=Math.floor(Math.random()*str.length)+1
    pass+=str.charAt(char)
  }
setPassword(pass)
  }, [length,number,character])
const copytext=useCallback(()=>{
  passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
},[password])
  useEffect(()=>{
    passwordGenrator()
  }
,[length,number,character,setPassword])
  return (
    <><div>
     <h1 className='font-bold text-2xl'>Password genrator</h1>
     <input className='bg-amber-200  w-70 h-10 text-center' type="text"
     value={password}
     ref={passwordRef}
      readOnly />
      <button onClick={copytext} className="bg-blue-500 text-white font-bold py-2 px-4 rounded group-hover:cursor-pointer">copy</button>
      <br/>
      <input onChange={(e)=>{
      setLength(e.target.value)
      }}  type="range" min={5} max={20}/>
      <label htmlFor="length">length:{length}</label>
      <input onChange={()=>{
        setnumber((prev)=>!prev)
      }} type="checkbox" />
      <label htmlFor="number">Number</label>
      <input onChange={()=>{
        setCharacter((prev)=>!prev)
      }} type="checkbox" />
      <label htmlFor="character">Character</label>


</div>
    </>
  )
}

export default App
