import "./layout.css";

function Layout({ children, header }) {

    return <>
        <div className="layout">
            <div className="container">
                <header>
                    <h1>회원관리</h1>
                    {header}
                </header>
                <main>
                    {children}
                </main>
            </div>
        </div>
    </>
}

export default Layout;