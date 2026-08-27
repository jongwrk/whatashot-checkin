import styled from "styled-components";
import {
  COLOR,
  DEVICE,
  RADIUS,
  SPACING,
} from "../../common/theme";

export const Container = styled.div`
  display: grid;
  width: 50%;
  max-width: 400px;
  align-self: center;
  justify-self: center;
  background-color: ${COLOR.LIGHT};
  border-radius: ${RADIUS};
  padding: ${SPACING.L};
  gap: ${SPACING.L};
  margin: ${SPACING.L};

  ${DEVICE.MOBILE} {
    width: calc(100% - ${SPACING.L} * 2);
  }
`;
