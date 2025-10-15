import styled from 'styled-components';

const Button = styled.button`
  background: ${props => props.primary ? props.theme.colors.primary : 'white'};
  color: ${props => props.primary ? 'white' : props.theme.colors.primary};
  font-size: 0.9rem;
  padding: 0.8em 1.2em;
  border: 2px solid ${props => props.theme.colors.primary};
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  min-width: 120px;
  
  ${props => props.theme.device.mobile} {
    font-size: 1rem;
    min-width: 140px;
  }
  
  ${props => props.theme.device.tablet} {
    font-size: 1.1rem;
    min-width: 160px;
  }

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(1px);
  }
`;

export default Button;
