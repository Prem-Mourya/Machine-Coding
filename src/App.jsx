import "./App.css";
import AutoComplete from "./components/AutoComplete";

function App() {
  const staticData = [
    "apple",
    "banana",
    "orange",
    "grape",
    "mango",
    "pineapple",
    "strawberry",
    "blueberry",
    "kiwi",
    "watermelon",
    "peach",
    "cherry"
  ];
    

  const fetchSuggestions = () => {};

  return (
    <div>
      <h1>Autocomplete / Typeahead</h1>
      {/* Input field */}
      <AutoComplete
        placeholder={"Enter recipe"}
        // staticData = {staticData}
        fetchSuggestions={fetchSuggestions}
        dataKey = {"name"}
        customLoading = {<>Loding Recipes...</>}
        onSelect = {(res) => console.log(res)}
        onChange = {(input) => {}}
        onBlur = {(e) => {}}
        onFoucs = {(e) => {}}
        constumStyle = {{}}
      />
    </div>
  );
}

export default App;
