import styled from "styled-components";
import {
  COLOR,
  DEVICE,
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
