import Footer from "./components/Footer/Footer";
import Images from "./components/Images/Images";
import Timer from "./components/Timer/Timer";
import Title from "./components/Title/Title";
import AudioPlayer from "./components/AudioPlayer/AudioPlayer";

function App() {
  return (
    <>
      <AudioPlayer />
      <Images />
      <div className="container">
        <Title />
        <Timer />
        <Footer />
      </div>
    </>
  );
}

export default App;
