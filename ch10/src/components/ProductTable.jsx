import "./producttable.css";
import { GRADE_CLASS } from "./constants.js";

function ProductTable({ mode, members, filteredMember, filteredAgree }) {

    return <>
        <section className="member-table">
            <div className="table-info">
                <span>조회 {filteredMember.length}명 / 전체 {members.length}명</span>
                <span>문자 수신 동의 {filteredAgree.length}명</span>
            </div>
            <div className="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th className="check">
                                <input type="checkbox" disabled={mode !== "D"} />
                            </th>
                            <th>아이디</th>
                            <th>이름</th>
                            <th>성별</th>
                            <th>등급</th>
                            <th>연락처</th>
                            <th>가입일</th>
                            <th>문자수신</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredMember.length === 0 ?
                                (
                                    <tr>
                                        <td colSpan={9} className="empty">
                                            조회된 상품이 없습니다.
                                        </td>
                                    </tr>
                                ) :
                                (
                                    filteredMember.map(member => (
                                        <tr key={member.id}>
                                            <td className="check">
                                                <input type="checkbox" disabled={mode !== "M" && mode !== "D"} />
                                            </td>
                                            <td>{member.memberId}</td>
                                            <td>{member.name}</td>
                                            <td>{member.gender ? "남" : "여"}</td>
                                            <td>
                                                <span className={`badge ${GRADE_CLASS[member.grade]}`}>{member.grade}</span>
                                            </td>
                                            <td>{member.phone}</td>
                                            <td>{member.regDate}</td>
                                            <td>{member.sms ? "동의" : "거부"}</td>
                                        </tr>
                                    ))
                                )
                        }
                    </tbody>
                </table>
            </div>
        </section>

    </>
}

export default ProductTable;