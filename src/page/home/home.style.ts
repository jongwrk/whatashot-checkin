import styled from "styled-components";
//
import { COLOR, RADIUS, SPACING } from "../../common/theme";
import { CButton } from "../../component/CButton";

export const CardWrapper = styled.div`
  display: grid;
  background-color: ${COLOR.LIGHT};
  overflow: scroll;
  border-radius: ${RADIUS};
  padding: ${SPACING.S};
  gap: ${SPACING.S};
  max-height: 400px;
`;

export const Label = styled.p`
  align-content: center;

  span {
    color: ${COLOR.PRIMARY};
  }
`;

export const InfoName = styled.p`
  align-content: center;

  span {
    background-color: ${COLOR.MALE_BG};
    color: ${COLOR.MALE};
    border-radius: ${RADIUS};
    margin-inline: ${SPACING.XS};
    padding: ${SPACING.XS};
    font-size: clamp(10px, 1.5vw, 12px);
  }
`;

export const InfoTicket = styled.p`
  text-align: left;
  align-content: center;
  justify-self: center;
  line-height: normal;
`;

export const Checkin = styled(CButton)`
  margin: ${SPACING.M};
`;
