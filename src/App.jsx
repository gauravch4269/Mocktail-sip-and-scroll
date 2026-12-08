import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText); // plugins activate karne ke liye

function App() {
  return (
    <div className="flex-center h-[100vh]">
      <h1 className="text-3xl text-violet-300">Hello GSAP</h1>
    </div>
  );
}

export default App;
