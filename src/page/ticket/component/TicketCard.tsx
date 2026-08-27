import styled, { css } from "styled-components";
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

function TicketCard({
  data,
  onClick,
}: {
  data: {
    id: string;
    isRegular: boolean;
    isGroup: boolean;
    price: number;
    weeklyCount: number;
    totalCount: number;
    expire: number;
    managerList: {
      id: string;
      name: string;
      price: number;
    }[];
  };
  onClick: () => void;
}) {
  return (
    <Container onClick={onClick}>
      <Label
        $bgColor={
          data.isRegular ? COLOR.PRIMARY : COLOR.GREY
        }
      />
      <Content>
        <Grid>
          <Text $align="center">
            {`[${data.isRegular ? "정규" : "쿠폰"}/${data.isGroup ? "그룹" : "개인"}]`}
          </Text>
          <Text $align="center">
            {data.price?.toLocaleString()} 원
          </Text>
          <br />
          <Text>
            주 {data.weeklyCount} 회 | 총 {data.totalCount}{" "}
            회
          </Text>
          <Text>유효기간 {data.expire} 일</Text>
          <br />
          {data.managerList?.length ? (
            <Text>
              가격 설정 {data.managerList.length} 건
            </Text>
          ) : (
            <Text>기본가 적용</Text>
          )}
        </Grid>
      </Content>
    </Container>
  );
}

export default TicketCard;
