const WelcomeMessage = ({ handleGetPostclick }) => {
  return (
    <center className="welcomeMessg">
      <h1>These is no products list to show</h1>
      <button
        type="button"
        onClick={handleGetPostclick}
        className="btn btn-primary"
      >
        Get Server Posts
      </button>
    </center>
  );
};
export default WelcomeMessage;
