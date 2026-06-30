import React, { use, useState } from "react";
import './Input.css';

function Input(props){
    const [value,setValue] = useState("");
    const [submit,setSubmit] = useState(false);

    function handleChange(event){
        setValue(event.target.value);
    }

    function onSubmit(){
        if(value.trim()==="") {
            alert("Enter a valid movie name!!");
            return ;
        }
        {props.onAddMovie(value)};
        setSubmit(true);
        setValue("");
    }

    return <div className="Input">
        <input type="text" placeholder="Enter movie name" onChange={handleChange} value={value} />
        <button onClick={onSubmit}>Add Movie</button>
    </div>;
}

export default Input;