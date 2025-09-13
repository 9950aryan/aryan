import Elss from "./Orr"
import Fruit from "./Fruit"
import State from "./state"
import Toggle from "./Toggle"
import Orr from "./Orr"



function App(){
  return (
<>
<div className="mb-28">
<Fruit />
<hr />

</div>

<br />
<State/>
<hr />
<div className="mb-28">
</div>

<Toggle />
<br />
<br />
<br />
<hr />

<Orr/>
</>
  )
}

export default App