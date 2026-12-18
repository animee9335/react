import { useState } from "react";
import "./app.css";
import Layout from "./components/Layout";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import Toolbar from "./components/Toolbar";

const EMPTY_FORM = {
    memberId: "", name: "", gender: "", grade: "", phone: "", regDate: "", sms: ""
};

const EMPTY_SEARCH = {
    name: "", grade: "전체"
};

function App() {

    const [memberData, setMemberData] = useState({
        lastId: 0,
        members: [
            {
                id: 1, memberId: "ppp111", name: "홍길동", gender: true, grade: "VIP", phone: "010-1234-5678", regDate: "2313-12-22", sms: true
            },
            {
                id: 2, memberId: "ppp222", name: "김영미", gender: false, grade: "골드", phone: "010-1244-5678", regDate: "2313-12-23", sms: true
            },
            {
                id: 3, memberId: "ppp333", name: "김철수", gender: true, grade: "실버", phone: "010-1235-5678", regDate: "2313-12-24", sms: false
            },
        ]

    })

    const [keyword, setKeyword] = useState(EMPTY_SEARCH);
    const [searchInput, setSearchInput] = useState(EMPTY_SEARCH);
    const [mode, setMode] = useState("R");
    const [form, setForm] = useState(EMPTY_FORM);

    const handleSearchOnClick = () => {
        setKeyword(searchInput);
    };

    const filteredMember = memberData.members.filter((m) =>
        m.name.includes(keyword.name.trim()) && (keyword.grade === "전체" || m.grade === keyword.grade)
    );

    const filteredAgree = memberData.members.filter((m) => m.sms);

    const handleResetOnClick = () => {
        setSearchInput(EMPTY_SEARCH);
        setKeyword(EMPTY_SEARCH);
    }

    const resetAll = () => {
        setMode("R");
        setForm(EMPTY_FORM);
    };

    const formToMember = () => ({
        ...form,
        memberId: form.memberId.trim(),
        name: form.name.trim(),
        gender: form.gender,
        grade: form.grade,
        phone: form.phone,
        regDate: form.regDate,
        sms: form.sms
    });

    const registerProduct = () => {
        setMemberData((prev) => ({
            lastId: prev.lastId + 1,
            members: [...prev.members, { id: prev.lastId + 1, ...formToMember() }],
        }));
    }


    return <Layout header={<Toolbar searchInput={searchInput} setSearchInput={setSearchInput}
        handleSearchOnClick={handleSearchOnClick} handleResetOnClick={handleResetOnClick} />}>

        <ProductTable mode={mode} setMode={setMode} resetAll={resetAll} form={form} setForm={setForm}
            members={memberData.members} filteredMember={filteredMember} filteredAgree={filteredAgree}
        />
        <ProductForm mode={mode} setMode={setMode} form={form} setForm={setForm} resetAll={resetAll} />
    </Layout>
}

export default App;