import styled from "styled-components";
import type { IManagerPrice } from "..";
import {
  GRButton,
  GText,
} from "../../../common/global.style";
import { SPACING } from "../../../common/theme";
import { DynamicDiv } from "../ticket.style";
import ManagerPrice from "./ManagerPrice";

const Wrapper = styled.div`
  display: grid;
  grid-template-rows: auto;
  gap: ${SPACING.M};
  margin-top: ${SPACING.M};
`;

const SubTitle = styled.p`
  align-content: center;
  padding-inline: ${SPACING.XS};
`;

function ManagerPriceList({
  dataList = [],
}: {
  dataList?: IManagerPrice[];
}) {
  return (
    <Wrapper>
      <DynamicDiv display="grid" col="1fr 1fr">
        <SubTitle>직원별 가격</SubTitle>
        <GRButton>가격 지정 ➕</GRButton>
      </DynamicDiv>
      {dataList!.length > 0 ? (
        <>
          {dataList.map((data) => (
            <ManagerPrice data={data} />
          ))}

          {/* <Direction>
            💡 가격을 지정한 직원은 입력한 금액으로
            적용됩니다.
          </Direction> */}
        </>
      ) : (
        <GText>모든 직원이 기본가 적용 상태 입니다.</GText>
      )}
    </Wrapper>
  );
}

export default ManagerPriceList;
