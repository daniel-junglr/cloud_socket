import { useEffect, useState } from 'react'
import { setup, api } from './cloudSocket'


const tryStringfy = j => {
    try {
        return JSON.stringify(j, undefined, 2);
    } catch(e) {
        return `${j}`;
    }
}


const App = () => {
    const [result, setResult] = useState(null);

    const test = async (method, body) => {
        const r = await api({
            method: method, 
            body: body
        });

        console.log(method, r);
        setResult(r);
    }

    const test1 = () => test('/echo', {message: 'echo'});
    const test2 = () => test('echo2',{info: {message: 'echo 2'}});
    const test3 = () => test('hi 😘', {message: '😘'});

    useEffect(() => {
        const uid = 'user456';

        setup({
            url: 'ws://localhost:8003/ws',
            uid, 
            access_token: 'token', 
            crypto_key: uid + '123',
        });
    }, []);

    return (
        <>
            <button onClick={test1}> test1 </button>
            <button onClick={test2}> test2 </button>
            <button onClick={test3}> test3 </button>
            <pre>
                Result:
                {tryStringfy(result)}
            </pre>
        </>
    )
}

export default App
