import { useState } from "react";

function Form() {

    const [name, setName] = useState("");

    return (
        <div style={{ margin: "20px", textAlign: "center" }}>
            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <h3>Hello {name}</h3>
        </div>
    );
}

export default Form;