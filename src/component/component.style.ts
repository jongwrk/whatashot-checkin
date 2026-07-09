import styled from "styled-components";
import { Title } from "../common/style";
import { SPACING } from "../common/theme";
import { CButton } from "./CButton";

export const Logo = styled.img`
  height: 100%;
  object-fit: cover;
`;

export const HiddenRadio = styled.input`
  display: none;
`;

export const CModalTitle = styled(Title)`
  font-weight: 700;
  margin-bottom: ${SPACING.M};
`;

export const CModalOneButton = styled(CButton)`
  justify-self: center;
`;

export const Subtitle = styled.p`
  font-size: clamp(10px, 1.5vw, 13px);
  font-weight: 600;
`;
