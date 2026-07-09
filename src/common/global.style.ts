import styled from "styled-components";
//
import { CButton } from "../component/CButton";
import { COLOR, DEVICE, RADIUS, SPACING } from "./theme";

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
`;

export const Wrapper = styled.div`
  display: grid;
  background-color: ${COLOR.LIGHT};
  overflow: scroll;
  border-radius: ${RADIUS};
  gap: ${SPACING.S};
`;

export const ResultWrapper = styled(Wrapper)`
  background-color: ${COLOR.WHITE};
  width: 600px;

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

interface GenderProps {
  $gender?: string;
}

export const InfoGenderName = styled.p<GenderProps>`
  align-content: center;

  span {
    background-color: ${(props) =>
      props.$gender === "남"
        ? COLOR.MALE_BG
        : COLOR.FEMALE_BG};
    color: ${(props) =>
      props.$gender === "남" ? COLOR.MALE : COLOR.FEMALE};
    border-radius: ${RADIUS};
    margin-inline: ${SPACING.XS};
    padding: ${SPACING.XS};
    font-size: clamp(10px, 1.5vw, 12px);
  }
`;

export const InfoBlock = styled.p`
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
