import React from 'react'
import styled from 'styled-components';

function Footer() {
  return (
    <Root>
      <h1>Footer</h1>
    </Root>
  )
}

const Root = styled.div`
  width: 100%;
  padding: 20px;
  text-align: center;

  h1 {
    font-size: 24px;
  }
`

export default Footer
