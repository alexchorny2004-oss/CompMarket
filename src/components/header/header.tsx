import React from "react";
import {Container, Nav, Navbar} from "react-bootstrap";
import {Link} from "react-router-dom";

interface Props {
    title: string;
}

export default function Header({title}: Props) {
    return (
        <Navbar bg="light" expand="md" className="app-header">
            <Container>
                <Navbar.Brand className="fw-bold">{title}</Navbar.Brand>
                <Nav className="ms-auto">
                    <Nav.Link as={Link} to="/">Каталог</Nav.Link>
                    <Nav.Link as={Link} to="/blog">Блог</Nav.Link>
                </Nav>
            </Container>
        </Navbar>
    );
}
