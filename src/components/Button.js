function Button(props) {
  return (
    <button className={props.isPrimary ? "btn primary" : "btn secondary"}>
      {props.isPrimary ? "Explore Gallery" : "Learn More"}
    </button>
  );
}

export default Button;