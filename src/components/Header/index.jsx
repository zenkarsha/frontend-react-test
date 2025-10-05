import React from 'react';
import styled from 'styled-components';
import { Link } from "react-router-dom";

function Header() {
  return (
    <Root>
      <h1>Header</h1>
      <Nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </Nav>
    </Root>
  )
}

const Root = styled.div`
  width: 100%;
  padding: 20px;
  text-align: center;

  h1 {
    font-size: 24px;
    margin-bottom: 20px;
  }
`

const Nav = styled.nav`
  a {
    margin-right: 20px;

    &:last-child {
      margin-right: 0px;
    }

    &:hover {
      text-decoration: underline;
    }
  }
`;

export default Header
