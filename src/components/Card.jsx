const Card = (props) => {
  return (
    <div className="Card">
      <img
        src={props.image}
        alt={props.name}
        className="card-image"
      />

      <h3>{props.name}</h3>

      <p>{props.description}</p>

      <button>Learn More</button>
    </div>
  );
};

export default Card;