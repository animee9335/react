import { useState } from "react"

function MultiInputSample3() {

    const [inputValues, setInputValues] = useState({
        num1: "",
        num2: "",
        num3: "",
    });

    const [ischecked, setIsChecked] = useState({
        num1: false,
        num2: false,
        num3: false,
    });

    const [sum, setSum] = useState("");

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValues({
            ...inputValues,
            [name]: value,
        })
    };

    const handleOnCheck = (e) => {
        const { name, checked } = e.target;
        setIsChecked({
            ...ischecked,
            [name]: checked,
        })
    };

    const handleOnClick = () => {
        const total = Number(ischecked.num1 ? inputValues.num1 : 0) + Number(ischecked.num2 ? inputValues.num2 : 0) + Number(ischecked.num3 ? inputValues.num3 : 0);
        setSum(total);
    };

    return <>
        <input type="checkbox" name="num1" checked={ischecked.num1} onChange={handleOnCheck} />
        <input type="text" name="num1" value={inputValues.num1} onChange={handleOnChange} placeholder="num1" />

        <input type="checkbox" name="num2" checked={ischecked.num2} onChange={handleOnCheck} />
        <input type="text" name="num2" value={inputValues.num2} onChange={handleOnChange} placeholder="num2" />

        <input type="checkbox" name="num3" checked={ischecked.num3} onChange={handleOnCheck} />
        <input type="text" name="num3" value={inputValues.num3} onChange={handleOnChange} placeholder="num3" />
        <button onClick={handleOnClick}>합산</button>

        <h1>합계: {sum}</h1>
    </>
}

export default MultiInputSample3