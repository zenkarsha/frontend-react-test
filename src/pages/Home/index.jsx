import React, { useState, useEffect, useRef } from "react";
import styled from 'styled-components';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Header />
      <Page>
        Hello, World!
      </Page>
      <Footer />
    </>
  )
}

const Page = styled.div`
  display:flex;
  justify-content: center;
  align-items: center;
  height: 60vh;
  font-size: 42px;
`

export default HomePage
