import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { Navbar, Nav, Form, Button, Container, NavDropdown } from 'react-bootstrap';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';

export default function MainNav() {
  const [searchField, setSearchField] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    setIsExpanded(false); // 送出表單時關閉 navbar
  
    const queryString = `title=true&q=${searchField}`;
    setSearchHistory(current => [...current, queryString]); // 記錄搜尋歷史
  
    router.push(`/artwork?${queryString}`);
  }

  return (
    <>
      <Navbar
        expanded={isExpanded}
        onToggle={() => setIsExpanded(!isExpanded)}
        className="fixed-top navbar-dark bg-primary"
        expand="lg"
      >
        <Container>
          <Navbar.Brand>ShuTing Hsu</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Link href="/" passHref legacyBehavior>
                <Nav.Link active={router.pathname === "/"} onClick={() => setIsExpanded(false)}>Home</Nav.Link>
              </Link>
              <Link href="/search" passHref legacyBehavior>
                <Nav.Link active={router.pathname === "/search"} onClick={() => setIsExpanded(false)}>Advanced Search</Nav.Link>
              </Link>
              <Link href="/favourites" passHref legacyBehavior>
                <Nav.Link active={router.pathname === "/favourites"} onClick={() => setIsExpanded(false)}>Favourites</Nav.Link>
              </Link>
            </Nav>
            &nbsp;
            <Form className="d-flex" onSubmit={handleSubmit}>
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                onChange={(e) => setSearchField(e.target.value)}
              />
              <Button type="submit" variant="outline-light">Search</Button>
            </Form>
            &nbsp;
            <Nav className="ms-auto">
              <NavDropdown title="User Name" id="basic-nav-dropdown">
                <Link href="/favourites" passHref legacyBehavior>
                  <NavDropdown.Item active={router.pathname === "/favourites"} onClick={() => setIsExpanded(false)}>Favourites</NavDropdown.Item>
                </Link>
                <Link href="/history" passHref legacyBehavior>
                <NavDropdown.Item active={router.pathname === "/history"} onClick={() => setIsExpanded(false)}>Search History</NavDropdown.Item>
              </Link>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <br /><br />
    </>
  );
}
