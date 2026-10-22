import styled, { css } from "styled-components";
//
import {
  Grid,
  Hover,
  Text,
} from "../../../common/common.style";
import {
  COLOR,
  HEIGHT,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import {
  TICKET_FORMAT_TEXT,
  TICKET_LESSON_TEXT,
} from "../../../constant/ticket";
import type { ITicket } from "../../../model/ticket";

const Container = styled.div`
  overflow: hidden;
  border-radius: ${RADIUS};
  background-color: ${COLOR.WHITE};

  cursor: pointer;

  ${Hover(css`
    opacity: 0.7;
  `)}
`;

const Label = styled.div<{ $bgColor: string }>`
  height: ${HEIGHT.S};
  background-color: ${({ $bgColor }) => $bgColor};
`;

const Content = styled.div`
  padding: ${SPACING.L};
`;

function Card({
  data,
  onClick,
}: {
  data: ITicket;
  onClick: () => void;
}) {
  return (
    <Container onClick={onClick}>
      <Label
        $bgColor={
          data.format === "REGULAR"
            ? COLOR.PRIMARY
            : COLOR.GREY
        }
      />
      <Content>
        <Grid>
          <Text $align="center">
            {TICKET_FORMAT_TEXT[data.format ?? ""]}/
            {TICKET_LESSON_TEXT[data.lesson ?? ""]}
          </Text>
          <Text $align="center">
            {data.price?.toLocaleString()} 원
          </Text>
          <br />
          <Text>
            {data.format === "REGULAR"
              ? `주 ${data.weeklyCount}`
              : `월 ${data.monthlyCount}`}{" "}
            회 | 총 {data.totalCount} 회
          </Text>
          <Text>유효기간 {data.duration} 일</Text>
          <br />
          {data.priceList?.length ? (
            <Text>
              가격 설정 {data.priceList.length} 건
            </Text>
          ) : (
            <Text>기본가 적용</Text>
          )}
        </Grid>
      </Content>
    </Container>
  );
}

export default Card;
