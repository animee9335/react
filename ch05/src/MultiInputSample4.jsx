import { useState } from "react";

function MultiInputSample4() {

    const [inputValues, setInputValues] = useState([
        {
            name: "num1",
            checked: false,
            value: "",
        },
        {
            name: "num2",
            checked: false,
            value: "",
        },
        {
            name: "num3",
            checked: false,

            value: "",
        },
    ]);

    const [sum, setSum] = useState("");

    const handleCheckedOnChange = (e) => {
        const newInputForm = inputValues.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    checked: e.target.checked,
                }
            }
            return form;
        });
        setInputValues(newInputForm);
    }

    const handleOnChange = (e) => {
        const newInputForm = inputValues.map(form => {
            if (form.name === e.target.name) {
                return {
                    ...form,
                    value: e.target.value,
                }
            }
            return form;
        });
        setInputValues(newInputForm);
    }

    const handleSumOnClick = () => {
        let total = 0;
        for (let i = 0; i < inputValues.length; i++) {
            if (inputValues[i].checked) {
                total += Number(inputValues[i].value)
            }
        }
        setSum(total);
    }


    return <>
        {
            inputValues.map(form => (
                <>
                    <input type="checkbox" name={form.name} checked={form.checked} onChange={handleCheckedOnChange} />
                    <input type="text" name={form.name} value={form.value} onChange={handleOnChange} />
                </>
            ))
        }
        <button onClick={handleSumOnClick}>합산</button>
        <h1>합계: {sum}</h1>
    </>
}

export default MultiInputSample4;