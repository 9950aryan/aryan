
function Fruit(){
  function callfun(){
    // alert{"function called"}
    alert("function called ")
  }

  const fruit=(name)=>{
    alert(name)
  }



  return (
    <div>
      <h1>Event and function call</h1>
      <button onClick={()=>fruit("Apple")}>Apple</button>
      <button onClick={()=>fruit("Banana")}>Banana</button>
    

      </div>
  )
}

export default Fruit