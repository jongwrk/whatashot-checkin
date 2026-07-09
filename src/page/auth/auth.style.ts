import styled from "styled-components";
import {
  COLOR,
  DEVICE,
  PADDING,
  RADIUS,
  SPACING,
} from "../../common/theme";

export const Container = styled.div`
  justify-content: center;
  align-items: center;
  display: flex;
  font-size: 11px;
`;

export const Wrapper = styled.div`
  background-color: ${COLOR.LIGHT};
  border-radius: ${RADIUS};
  width: 50%;
  max-width: 400px;
  padding: ${SPACING.L};
  display: flex;
  flex-direction: column;
  gap: ${SPACING.XL};

  ${DEVICE.MOBILE} {
    width: 100%;
    margin: ${SPACING.S};
  }
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.M};
`;

export const AuthInput = styled.input`
  margin: 0;
  border-radius: ${RADIUS};
  font-family: "Pretendard", sans-serif;
  font-size: clamp(11px, 1.5vw, 13px);
  border: none;
  outline: none;
  padding: ${PADDING.RECT};
  max-height: 32px;
  color: ${COLOR.GREY};

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;
