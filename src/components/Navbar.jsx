import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link, useNavigate } from "react-router-dom";

import { useSearchParams } from "react-router-dom";

function NavScrollExample() {
  let [q, setQ] = useState("")
  let [searchparam] = useSearchParams()
  useEffect(() => {
    setQ(searchparam.get("q") ?? "");

  }, [searchparam])

  let navigate = useNavigate()
  let [search, setSearch] = useState("")
  function postEvent(e) {
    e.preventDefault();
    navigate(`/?q=${search}`);
    setSearch("")
  }
  return (
    <Navbar expand="lg" className="navbar" >
      <Container fluid>
        <Navbar.Brand as={Link} to={`/?q`}>Food page</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to={`/?q=Pizza`}>Pizza</Nav.Link>
            <Nav.Link as={Link} to={`/?q=Burger`}>Burger</Nav.Link>
            <Nav.Link as={Link} to={`/?q=ege`}>Ege</Nav.Link>
            <Nav.Link as={Link} to={`/?q=ice`}>Rice</Nav.Link>
            <Nav.Link as={Link} to={`/?q=cream`}>Ice</Nav.Link>


          </Nav>
          <Form className="d-flex" onSubmit={postEvent} role='search'>
            <Form.Control
              type="search" value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="me-2"
              aria-label="Search"
            />
            <Button type="submit" variant="outline-success">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;