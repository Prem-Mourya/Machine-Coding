import { useState } from "react";

const AutoComplete = ({
  staticData,
  placeholder = "",
  fetchSuggestions,
  dataKey = "",
  customLoading = "Loding...",
  onSelect = () => {},
  onChange = () => {},
  onBlur = () => {},
  onFoucs = () => {},
  constumStyle,
}) => {
  const [inputField, setInputField] = useState();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (event) => {
    const inputValue = event.target.value;
    setInputField(inputValue);
    onChange(inputValue);
  };
  return (
    <div className="container">
      <input
        type="text"
        value={inputField}
        placeholder={placeholder}
        style={constumStyle}
        onBlur={onBlur}
        onFocus={onFoucs}
        onChange={handleInputChange}
      />
    </div>
  );
};

export default AutoComplete;
