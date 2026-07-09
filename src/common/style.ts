import styled from "styled-components";
//
import { CButton } from "../component/CButton";
import { SPACING } from "./theme";

export const Container = styled.div`
  display: grid;
  grid-template-rows: auto auto 1fr;
  margin: ${SPACING.S};
  gap: ${SPACING.M};
`;

export const Head = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding-inline: ${SPACING.XS};
`;

export const Title = styled.h1`
  font-size: clamp(12px, 1.5vw, 16px);
  font-weight: bold;
  text-align: center;
  align-content: center;
`;

export const Back = styled(CButton)`
  justify-self: left;
`;

export const Add = styled(CButton)`
  justify-self: right;
  font-size: clamp(9px, 1.5vw, 11px);
`;

export const Text = styled.p`
  font-size: clamp(10px, 1.5vw, 13px);
`;
