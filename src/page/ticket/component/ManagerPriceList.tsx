import styled from "styled-components";
import type { IManagerPrice } from "..";
import { Text } from "../../../common/global.style";
import { SPACING } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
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
        <CButton style={{ marginLeft: "auto" }}>
          직원 추가 ➕
        </CButton>
      </DynamicDiv>
      {dataList!.length > 0 ? (
        dataList.map((data) => <ManagerPrice data={data} />)
      ) : (
        <Text>모든 직원이 기본가 적용 상태 입니다.</Text>
      )}
    </Wrapper>
  );
}

export default ManagerPriceList;
