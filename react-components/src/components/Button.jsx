function Button(props) {
  return (
    <button onClick={() => alert("Button Clicked!")}>
      {props.text}
    </button>
  );
}

export default Button;