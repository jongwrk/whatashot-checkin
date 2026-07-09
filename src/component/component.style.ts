import styled from "styled-components";
import { Title } from "../common/global.style";
import { SPACING } from "../common/theme";
import { CButton } from "./CButton";

export const Logo = styled.img`
  height: 100%;
  object-fit: cover;
`;

export const HiddenRadio = styled.input`
  display: none;
`;

export const Subtitle = styled.p`
  font-size: clamp(10px, 1.5vw, 13px);
  font-weight: 600;
`;
