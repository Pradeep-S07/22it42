import React, { useState } from 'react';
import './Url.css';

const Url = () => {

    // const [url,setUrl] = useState([""])

    // const short = setUrl.sort((url) => (a-b))

    return (
        <>
        <h2 className='header'>URL Shortner</h2>
        <div className='input'>
            <input type='text' placeholder='Enter your url' className='input-container'/>
            <button className='input-button'>Change</button>
        </div>
        </>

    );
}

export default Url;
