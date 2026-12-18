import "./productform.css";
import { GRADE } from "./constants.js";

function ProductForm({ mode, setMode, form, setForm, resetAll }) {

    const handleFormOnChange = (e) => {
        setForm(prev =>
        ({
            ...prev,
            [e.target.name]: e.target.value,
            [e.target.type]: e.target.checked,
        }))
    }


    const handleRegisterOnClick = () => {
        // resetAll();

        setMode("C");
    }

    const handleModifyOnClick = () => {
        // resetAll();

        setMode("M");
    }

    const handleDeleteOnClick = () => {
        // resetAll();

        setMode("D");
    }

    const handleConfirmOnClick = () => {
        if (mode === "C") {

        }
        else if (mode === "M") {

        }
        else if (mode === "D") {

        }

        resetAll();
    }

    const handleCancelOnClick = () => {
        resetAll();

    }

    console.log(mode);
    console.log(form);
    console.log("memberId:", form?.memberId, "/ form:", form);

    return <>
        <aside className="member-detail" >
            <div className="detail-header">
                <h2>회원 상세</h2>
                <p>아래 버튼으로 작업을 시작하세요</p>
            </div>
            <fieldset className="detail-form" disabled={mode === "R"}>
                <label>
                    <span className="required">아이디</span>
                    <input type="text" name="memberId" value={form.memberId} onChange={handleFormOnChange} />
                </label>
                <label>
                    <span className="required">이름</span>
                    <input type="text" name="name" value={form.name} onChange={handleFormOnChange} />
                </label>
                <div className="row">
                    <span>성별</span>
                    <label className="inline">
                        <input type="radio" value="남" name="gender" checked={form.gender === "남"} onChange={handleFormOnChange} />
                        남
                    </label>
                    <label className="inline">
                        <input type="radio" value="여" name="gender" checked={form.gender === "여"} onChange={handleFormOnChange} />
                        여
                    </label>
                </div>
                <label>
                    <span className="required">등급</span>
                    <select name="grade" value={form.grade} onChange={handleFormOnChange}>
                        <option value="" disabled>선택</option>
                        {
                            GRADE.map(grade => (<option key={grade.id} value={grade.value}>{grade.value}</option>))
                        }
                    </select>
                </label>
                <label>
                    <span>연락처</span>
                    <input type="text" placeholder="010-0000-0000" name="phone" value={form.phone} onChange={handleFormOnChange} />
                </label>
                <label>
                    <span>가입일</span>
                    <input type="date" name="regDate" value={form.regDate} onChange={handleFormOnChange} />
                </label>
                <div className="row">
                    <span>문자수신</span>
                    <label className="inline">
                        <input type="checkbox" name="sms" checked={form.sms} onChange={(e) => { e.target.checked }} />
                        마케팅 문자 수신 동의
                    </label>
                </div>
            </fieldset>
            <div className="detail-buttons">
                <div>
                    <button className="btn-register" onClick={handleRegisterOnClick} disabled={mode !== "R"}>등록</button>
                    <button className="btn-modify" onClick={handleModifyOnClick} disabled={mode !== "R"}>수정</button>
                    <button className="btn-delete" onClick={handleDeleteOnClick} disabled={mode !== "R"}>삭제</button>
                </div>
                <div>
                    <button className="btn-confirm" onClick={handleConfirmOnClick} disabled={mode === "R"}>확인</button>
                    <button className="btn-cancel" onClick={handleCancelOnClick} disabled={mode === "R"}>취소</button>
                </div>
            </div>
        </aside >
    </>
}

export default ProductForm;