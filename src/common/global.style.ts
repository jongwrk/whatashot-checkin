import styled from "styled-components";
//
import { CButton } from "../component/CButton";
import {
  COLOR,
  DEVICE,
  FONTSIZE,
  PADDING,
  RADIUS,
  SPACING,
} from "./theme";

export const GContainer = styled.div`
  display: grid;
  grid-template-rows: auto auto 1fr;
  margin: ${SPACING.S};
  gap: ${SPACING.M};
`;

export const GHead = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  padding-inline: ${SPACING.XS};
  max-height: 36px;
`;

export const GTitle = styled.h1`
  font-weight: 500;
  text-align: center;
  align-content: center;
  font-size: ${FONTSIZE.LARGE};
`;

export const GLButton = styled(CButton)`
  margin-right: auto;
`;

export const GRButton = styled(CButton)`
  margin-left: auto;
`;

export const GText = styled.p`
  color: ${(props) => props.color ?? COLOR.GREY};
`;

export const GDirection = styled(GText)`
  font-size: ${FONTSIZE.SMALL};
`;

export const GWrapper = styled.div`
  display: grid;
  overflow: scroll;
  border-radius: ${RADIUS};
  gap: ${SPACING.S};
`;

export const GWrapperMediumWidth = styled(GWrapper)`
  background-color: ${COLOR.LIGHT};
  width: 600px;
  padding: ${SPACING.L};

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

export const GWrapperSmallWidth = styled(GWrapper)`
  background-color: ${COLOR.LIGHT};
  width: 400px;
  padding: ${SPACING.L};

  ${DEVICE.MOBILE} {
    width: 100%;
  }
`;

export const GInfoWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 2fr;
  padding: ${SPACING.M};

  ${DEVICE.MOBILE} {
    grid-template-columns: 1fr 1fr;
  }
`;

export const GCGenderName = styled.p<{ $gender?: string }>`
  align-content: center;

  span {
    font-size: 10px;
    border-radius: ${RADIUS};
    margin-inline: ${SPACING.XS};
    padding: ${SPACING.XS};
    align-self: center;

    background-color: ${(props) =>
      props.$gender === "male"
        ? COLOR.MALE_BG
        : COLOR.FEMALE_BG};
    color: ${(props) =>
      props.$gender === "male" ? COLOR.MALE : COLOR.FEMALE};

    ${DEVICE.MOBILE} {
      font-size: 9px;
    }
  }
`;

export const GCenterText = styled.p`
  text-align: left;
  align-content: center;
  justify-self: center;
`;

export const GCModalTitle = styled(GTitle)`
  font-weight: 600;
  margin-bottom: ${SPACING.M};
`;

export const GCModalOneButton = styled(CButton)`
  justify-self: center;
`;

export const GCModalBottom = styled.div`
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: ${SPACING.M};
  justify-content: right;
`;

export const GCInputHead = styled.div`
  outline: none;
  align-content: center;
  border-radius: ${RADIUS};
  border: solid 1px ${COLOR.LIGHT};
  padding-inline: ${SPACING.M};
  background-color: ${COLOR.WHITE};
`;

export const GHWrapper = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: ${SPACING.M};

  ${DEVICE.MOBILE} {
    grid-template-columns: 60px 1fr;
  }
`;

export const GCCard = styled.div`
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

export const GColoredWrapper = styled(GWrapper)`
  padding: ${SPACING.M};
  background-color: ${COLOR.LIGHT};
  min-height: 120px;
`;

export const GCInput = styled.input<{
  $borderColor?: string;
  $textAlign?: string;
}>`
  margin: 0;
  height: 36px;
  outline: none;
  border-style: solid;
  border-width: 1px;
  font-family: "Pretendard", sans-serif;
  border-radius: ${RADIUS};
  padding: ${PADDING.RECT};
  color: ${COLOR.GREY};

  border-color: ${({ $borderColor }) =>
    $borderColor ?? "transparent"};
  text-align: ${({ $textAlign }) => $textAlign ?? "start"};

  &::placeholder {
    color: ${COLOR.GREY};
    opacity: 0.8;
  }
`;
