import { Suspense } from "react";
import "./App.css";
import Dasiy from "./component/Daisy/Dasiy";
import Navber from "./component/Navber/Navber";
import Priceing from "./component/Priceing/Priceing";
import Rechart from "./component/Recharts/Recharts";
import axios from "axios";
import Marks from "./component/Marks/Marks";





const priceingPromes =fetch('priceingData.json')
.then(res =>res.json())

const marsksPromes=axios.get("marksDara.json")

function App() {
  return (
    <>
      <header>
        <Navber></Navber>
        {/* <Dasiy></Dasiy> */}
      </header>
      <main>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <Priceing priceingPromes={priceingPromes}></Priceing>
        </Suspense>
        <Rechart></Rechart>

        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <Marks marsksPromes={marsksPromes}></Marks>
        </Suspense>
      </main>
      <footer></footer>
    </>
  );
}

export default App;
