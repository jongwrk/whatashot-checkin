import { transparentize } from "polished";
import styled from "styled-components";
//
import {
  MEMBER_STATE_COLOR,
  TICKET_STATE_COLOR,
} from "../../common/constant";
import { SPACING } from "../../common/theme";
import type {
  MemberStateType,
  TicketStateType,
} from "../../common/type";

const StateText = styled.p`
  align-self: center;
  justify-self: center;
  padding: ${SPACING.S};
  border-radius: 50%;
`;

export const MemberStateText = styled(StateText)<{
  state: MemberStateType;
}>`
  color: ${({ state }) => MEMBER_STATE_COLOR[state]};
  background-color: ${({ state }) =>
    transparentize(0.9, MEMBER_STATE_COLOR[state])};
`;

export const TicketStateText = styled(StateText)<{
  state: TicketStateType;
}>`
  justify-self: end;

  color: ${({ state }) => TICKET_STATE_COLOR[state]};
  background-color: ${({ state }) =>
    transparentize(0.9, TICKET_STATE_COLOR[state])};
`;
