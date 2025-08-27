import React from "react";


const Copy = () => {
  function copyHandler() {
    console.log("Copied!");
  }

  return <div>
    <p onCopy={copyHandler}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
      scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into
      electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
      Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
      PageMaker including versions of Lorem Ipsum.</p>
  </div>;
}


const Move = () => {
  const moveHandler = () => console.log("Move!");
  return (
    <p onMouseMove={moveHandler}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
      has
      been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
      scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into
      electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of
      Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus
      PageMaker including versions of Lorem Ipsum.</p>);
}
const App = () => {
  return (<main className="App">
    <Copy/>
    <Move/>
  </main>);
};


export default App;
