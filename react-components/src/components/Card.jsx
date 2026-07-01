function Card(props) {
    return (
        <div style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            margin: "15px",
            width: "250px",
            boxShadow: "0px 2px 8px gray"
        }}>
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </div>
    );
}

export default Card;