import styled from "styled-components";
import { COLOR, RADIUS, SPACING } from "../../common/theme";

export const Container = styled.div`
  justify-content: center;
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Wrapper = styled.div`
  background-color: ${COLOR.LIGHT};
  border-radius: ${RADIUS};
  padding: ${SPACING.XXL};
  width: 50%;
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.S};
`;

export const Label = styled.p`
  margin-bottom: 10px;
  padding-inline: ${SPACING.XS};
`;

export const AuthInput = styled.input`
  margin: 0;
  padding: ${SPACING.RECT};
  border-radius: ${RADIUS};
  border: none;
  outline: none;

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 1;
    text-indent: 0px;
    font-size: small;
  }
`;
