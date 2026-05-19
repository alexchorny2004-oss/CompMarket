import React from "react";
import Header from "../../components/header/header";
import {Container} from "react-bootstrap";
import {Outlet} from "react-router-dom";

function Main() {
    return (
        <Container fluid className="app-shell">
            <Header title="CompMarket"/>
            <main className="app-main">
                <Outlet/>
            </main>
        </Container>
    )
}

export default Main
