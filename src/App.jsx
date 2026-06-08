import './App.css';
import Card from './components/Card';
import reactImg from './assets/react.png';
import githubImg from './assets/github.png';
import stackImg from './assets/stackoverflow.png';
import viteImg from './assets/vite.png';
import canvaImg from './assets/canva.png';
import figmaImg from './assets/figma.png';
import freecodecampImg from './assets/freecodecamp.png';
import mdnImg from './assets/mdn.png';
import w3schoolsImg from './assets/w3schools.png';
import codepenImg from './assets/codepen.png';
function App() {
  return (
    <div className="App">
      <h1>Software Engineering Resource Board</h1>
      <h2>Helpful resources for developers and students</h2>

      <div className="card-container">
        <Card name="React Documentation" description="Learn the basics of React." image={reactImg} />
        <Card name="MDN Web Docs" description="Reference for HTML, CSS, and JavaScript." image={mdnImg} />
        <Card name="freeCodeCamp" description="Free coding courses." image={freecodecampImg} />
        <Card name="CodePen" description="Online editor for front-end projects." image={codepenImg} />
        <Card name="GitHub" description="Host and manage your code." image={githubImg} />
        <Card name="Stack Overflow" description="Find coding solutions." image={stackImg} />
        <Card name="Vite" description="Fast build tool for React projects." image={viteImg} />
        <Card name="Canva" description="Create graphics and presentations." image={canvaImg} />
        <Card name="Figma" description="Design UI and UX projects." image={figmaImg} />
        <Card name="W3Schools" description="Tutorials for web development." image={w3schoolsImg} />
      </div>
    </div>
  );
}

export default App;