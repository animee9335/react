import "./toolbar.css";
import { GRADE } from "./constants.js";


function Toolbar({ searchInput, setSearchInput, handleSearchOnClick, handleResetOnClick }) {


    const handleSearchInputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearchOnClick();

        }
    }

    const handleSearchInputOnChange = (e) => {
        setSearchInput({
            ...searchInput,
            [e.target.name]: e.target.value
        })

    }

    return <>
        <fieldset className="search-bar">
            <label>
                이름
                <input type="text" name="name" value={searchInput.name} onChange={handleSearchInputOnChange} onKeyDown={handleSearchInputOnKeyDown} />
            </label>
            <label>
                등급
                <select name="grade" value={searchInput.grade} onChange={handleSearchInputOnChange}>
                    <option key={0} value="전체">전체</option>
                    {
                        GRADE.map(grade => (<option key={grade.id} value={grade.value}>{grade.value}</option>))
                    }
                </select>
            </label>
            <button className="btn-search" onClick={handleSearchOnClick}>조회</button>
            <button className="btn-reset" onClick={handleResetOnClick}>초기화</button>
        </fieldset>
    </>
}

export default Toolbar;