import React, { useEffect, useReducer, useRef, useState } from 'react'
import { generate } from '../../Services/ApiCalls';
import ApiCallButton from './ApiCallButton';
import MicInputButton from './MicInputButton';

const Chatbot = ({ prompt, setPrompt, promptlog, setPromptlog, roles, baseURI }) => {

    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [text, setText] = useState('');
    const input = prompt;
    const trimmedinput = prompt.trim();
    const [islistening, setIslistening] = useState(false);
    const [istyping, setIstyping] = useState(false);


    useEffect(() => {

        window.addEventListener('keydown', handlekeypress);

        return () => {
            window.removeEventListener('keydown', handlekeypress);
        }
    }, []);
    const handlekeypress = (event) => {
        if (loading === false) {
            if (event.key === 'Enter') {
                event.preventDefault();
                if (trimmedinput.length > 0) {
                    handleclick(input);
                }
            }
        }
    };

    const handleChange = (e) => {
        setPrompt(e.target.value);
        setText(e.target.value);
    }

    const handleclick = (value) => {
        setloading(true);
        setPromptlog([...promptlog, { prompt: value }]);
        apicall(value);
        setPrompt('');
        setText("");

    }

    const apicall = async (value) => {
        try {
            const payload = { prompt: value, role: roles }
            const response = await generate(payload, baseURI);
            if (response.status === 200) {
                setPromptlog([...promptlog, { prompt: value, response: response.data.response }]);
                setloading(false);
            }
            else {
                console.log("generate", response.data.message);
                setloading(false);
            }
        }
        catch (error) {
            setloading(false);
        }
    }

    return (
        <div>
            <div className={`mb-4 ${promptlog?.length > 0 ? "chatgrid-bottom" : "chatgrid"}`}>
                {promptlog.length === 0 && <h3>How May I help you?</h3>}
                <div className={` border p-2 chatbox`} style={{ borderRadius: '20px' }}>
                    <div className=' d-flex justify-content-between '>
                        <textarea name="" id="" style={{ resize: 'none', width: '100%' }} className='my-2'
                            placeholder='ask me anything'
                            onChange={handleChange}
                            onKeyDown={handlekeypress}
                            value={text}></textarea>

                    </div>
                    <div className={`d-flex justify-content-end`}>
                        {(prompt.trim()).length > 0 && !loading && !islistening &&
                            <div className='d-flex justify-content-center align-items-center' style={{ width: 'fit-content' }}>
                                <ApiCallButton handleClick={handleclick} loading={loading} prompt={prompt} />
                            </div>}
                        {!loading && trimmedinput.length === 0 &&
                            <div className='d-flex justify-content-center align-items-center' style={{ width: 'fit-content' }}>
                                <MicInputButton setPrompt={setPrompt} handleclick={handleclick} setIslistening={setIslistening} setText={setText} />
                            </div>}
                        {
                            loading &&
                            <div className='d-flex justify-content-center align-items-center border px-2 py-3 rounded-5' style={{ width: 'fit-content' }}>
                                <div className='loader'></div>
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Chatbot;