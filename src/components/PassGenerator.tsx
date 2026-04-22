import { useState, useRef, useEffect } from "react";
import "./PassGenerator.css";

const generatePassword = (): string => {
    const PASSWORDSIZE = 18;
    const characters =
        "!\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";
    let randomNumber;
    let keystr = "";

    for (let i = 0; i < PASSWORDSIZE; i++) {
        randomNumber = Math.floor(Math.random() * characters.length);
        keystr = keystr + characters[randomNumber];
    }

    return keystr;
};

function PassGenerator() {
    const [password, setPassword] = useState("-");
    const [showMessage, setShowMessage] = useState(false);

    const textRef = useRef<HTMLDivElement | null>(null);

    const selectText = () => {
        if (!textRef.current) return;

        const selection = window.getSelection();
        if (!selection) return;

        const range = document.createRange();

        range.selectNodeContents(textRef.current);
        selection.removeAllRanges();
        selection.addRange(range);
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(password);
            setShowMessage(true);
        } catch (err) {
            console.error("Failed to copy", err);
        }
    };

    function getPassword() {
        const passwordTemp = generatePassword();
        setPassword(() => passwordTemp);
    }

    useEffect(() => {
        if (!showMessage) return;

        const timer = setTimeout(() => {
            setShowMessage(false);
        }, 3000);

        return () => clearTimeout(timer);
    }, [showMessage]);

    return (
        <>
            <div className="password-container">
                <h1>Press to generate a password</h1>
                <div
                    className="password-textbox"
                    ref={textRef}
                    onClick={selectText}
                    style={{ cursor: "pointer", userSelect: "text" }}
                >
                    {password}
                </div>
                <div className="button-conatiner">
                    <button onClick={getPassword}>Click!</button>
                    <button onClick={handleCopy}>Copy</button>
                </div>
            </div>
            {showMessage && <div className="message">Password copied!</div>}
        </>
    );
}

export default PassGenerator;
