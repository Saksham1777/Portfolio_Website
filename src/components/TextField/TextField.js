import React, { useState } from 'react';
import './TextField.css';

function TextField() {
    const [text, setText] = useState('');

    const handleChange = (event) => {
        setText(event.target.value);
    }

    return (
  <div>


    <div className="text-field-text-field-scroll-area">
      <div className="spaced-textbox">
        <h4>WELCOME</h4>
      </div>
      <div className="text-field-box">
        <h4>HELLO.</h4>
        <p>I AM </p>
      </div>
    </div>
  </div>
);

}

export default TextField;