import "./spinner.css";
const Spinner = () => {
  return (
    <div className="spinner_contain">
      <div className="spinner_element"></div>
      <div className="ball_container">
        <div className="ball"></div>
      </div>
    </div>
  );
};

export default Spinner;
