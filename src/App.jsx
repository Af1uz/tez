import './App.css';
import {useState } from "react";
function App() {

  let [son, setSon] = useState(0);
  let [savol, setSavol] = useState("React qanaqa framework yoki library");
  let [savol2, setSavol2] = useState("Library")
  let [savol3, setSavol3] = useState("FrameWork")
  let [savol4, setSavol4] = useState("Ikkisi ham tori")

  const handleSon = (e) => {

    if(son === 0){
      alert("true")
    setSon((son) => son + 1);

    setSavol("Reacti foydali tomoni nechta");
    setSavol2("5");
    setSavol3("3");
    setSavol4("0");

    }else{
      alert("xato")
    }

  }
  const handleXato = (e) => {
    if(son === 1){
      alert("tori")
      setSon((son) => son + 1);

      setSavol("Props nima?");
      setSavol2("Ikisiga ham");
      setSavol3("Bola->ota");
      setSavol4("Ota->bola ");

    }else if(son === 4){
      alert("tori")
      setSon((son) => son + 1);

      setSavol("useEfekt nima");
      setSavol2("son qoshib beradgan huk");
      setSavol3("Api sorov");
      setSavol4("callbek funksiya");
    }else if(son === 5){
      setSavol("Oyin tugadii!!!")
    }


    if(son === 3){
      alert("tori")
      setSon((son) => son + 1);

      setSavol("useEfekt nima");
      setSavol2("son qoshib beradgan huk");
      setSavol3("Api sorov");
      setSavol4("callbek funksiya");

    }else{
      alert("xato")
    }
    
  }
  const handleXato2 = (e) => {
    if(son === 2){
      alert("tori")
      setSon((son) => son + 1);
      
      setSavol("useState Qanaqa son ");
      setSavol2("oxirgi son");
      setSavol3("Boshlangich son");
      setSavol4("Orta son");

    }{
      alert("xato")
    }

    
    
  }

  return (
    <div className="App">
      
      <div className="App_foter">

      <div className="app_foter2">

      <div className="div">

      <h2 className='textt' >{savol} </h2>

      <h1 className='mmm' >Score 5/{son} </h1>

      <button className='ppp' onClick={handleSon}  > {savol2} </button>
      <button className='ppp' onClick={handleXato} > {savol3} </button>
      <button className='ppp' onClick={handleXato2} > {savol4} </button>

      </div>

      </div>

      </div>

    </div>
  );
}

export default App;
