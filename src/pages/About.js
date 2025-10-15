import React from 'react';
import styled from 'styled-components';

const AboutWrapper = styled.div`
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  color: #333;
`;

const About = () => {
  return (
    <AboutWrapper>
      <Title>About Page</Title>
      <p>This is a React application built with styled-components and react-router-dom.</p>
    </AboutWrapper>
  );
};

export default About;
