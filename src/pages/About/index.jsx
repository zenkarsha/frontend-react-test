import React, { useState, useEffect, useRef } from "react";
import styled from 'styled-components';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const HomePage = () => {
  return (
    <>
      <Header />
      <Page>
        About
      </Page>
      <Footer />
    </>
  )
}

const Page = styled.div`
  font-size: 42px;
`

export default HomePage
