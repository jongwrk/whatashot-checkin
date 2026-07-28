import styled from "styled-components";
//
import { CButton } from "../component/CButton";
import {
  COLOR,
  DEVICE,
  PADDING,
  RADIUS,
  SPACING,
} from "./theme";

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
  max-height: 36px;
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
  color: ${(props) => props.color};
`;

export const Wrapper = styled.div`
  display: grid;
  overflow: scroll;
  border-radius: ${RADIUS};
  gap: ${SPACING.S};
`;

export const WrapperMediumWidth = styled(Wrapper)`
  background-color: ${COLOR.WHITE};
  width: 600px;

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

export const WrapperSmallWidth = styled(Wrapper)`
  background-color: ${COLOR.WHITE};
  width: 400px;

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

export const InfoWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 2fr;
  padding: ${SPACING.M};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr 1fr;
  }
`;

interface IGenderProps {
  $gender?: string;
}

export const CGenderName = styled.p<IGenderProps>`
  align-content: center;

  span {
    background-color: ${(props) =>
      props.$gender === "male"
        ? COLOR.MALE_BG
        : COLOR.FEMALE_BG};
    color: ${(props) =>
      props.$gender === "male" ? COLOR.MALE : COLOR.FEMALE};
    border-radius: ${RADIUS};
    margin-inline: ${SPACING.XS};
    padding: ${SPACING.XS};
    font-size: clamp(10px, 1.5vw, 12px);
  }
`;

export const CTextBlock = styled.p`
  text-align: left;
  align-content: center;
  justify-self: center;
  line-height: normal;
`;

export const CModalTitle = styled(Title)`
  font-weight: 700;
  margin-bottom: ${SPACING.M};
`;

export const CModalOneButton = styled(CButton)`
  justify-self: center;
`;

export const CModalBottom = styled.div`
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: ${SPACING.M};
  justify-content: right;
`;

export const CInputHead = styled.div`
  border-radius: ${RADIUS};
  border: solid 1px ${COLOR.GREY};
  outline: none;
  align-content: center;
  padding-inline: ${SPACING.M};
`;

export const HorizonWrapper = styled.div`
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: ${SPACING.M};
`;

export const CCard = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  text-align: center;
  height: 60px;
  background-color: ${COLOR.WHITE};
  color: ${COLOR.GREY};
  border-radius: ${RADIUS};
  gap: ${SPACING.M};
  padding-inline: 10px;

  ${DEVICE.MOBILE} {
  }
`;

export const ColoredWrapper = styled(Wrapper)`
  padding: ${SPACING.M};
  background-color: ${COLOR.LIGHT};
  min-height: 120px;
`;

export const CInput = styled.input<{
  $borderColor?: string;
  $textAlign?: string;
}>`
  margin: 0;
  border-radius: ${RADIUS};
  font-family: "Pretendard", sans-serif;
  font-size: clamp(11px, 1.5vw, 13px);
  border: solid 1px
    ${({ $borderColor }) => $borderColor ?? "transparent"};
  outline: none;
  padding: ${PADDING.RECT};
  max-height: 32px;
  color: ${COLOR.GREY};
  text-align: ${({ $textAlign }) => $textAlign ?? "start"};

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;
