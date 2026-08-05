import { useState } from "react";
import type { ITicketInfo } from "..";
import {
  GCInput,
  GCInputHead,
  GHWrapper,
  GWrapperSmallWidth,
} from "../../../common/global.style";
import { COLOR, SPACING } from "../../../common/theme";
import CRadio from "../../../component/CRadio";
import { DynamicDiv, Unit } from "../ticket.style";
import ManagerPriceList from "./ManagerPriceList";

function TicketInfo({ data }: { data?: ITicketInfo }) {
  const [type, setType] = useState(
    data?.isRegular ? "regular" : "coupon",
  );
  const [weeklyCount, setWeeklyCount] = useState(
    data?.weeklyCount ?? 1,
  );
  const [totalCount, setTotalCount] = useState(
    data?.totalCount ?? 4,
  );
  const [expire, setExpire] = useState(data?.expire ?? 30);
  const [price, setPrice] = useState(data?.price ?? 240000);
  const [managerList, setManagerList] = useState(
    data?.managerList,
  );

  function changeType() {
    if (type === "regular") {
      setType("coupon");
    } else {
      setType("regular");
    }
  }

  return (
    <GWrapperSmallWidth>
      <GHWrapper>
        <GCInputHead>종류</GCInputHead>
        <CRadio
          name="type"
          value={type}
          onChange={changeType}
          option={[
            {
              label: "정규",
              value: "regular",
            },
            {
              label: "쿠폰",
              value: "coupon",
            },
          ]}
        />
      </GHWrapper>
      <GHWrapper>
        <GCInputHead>횟수</GCInputHead>
        <DynamicDiv
          display="grid"
          col="1fr auto 1fr"
          gap={SPACING.M}
        >
          <DynamicDiv display="grid" col="1fr 32px 1fr">
            <Unit>주</Unit>
            <GCInput
              name="weeklyCount"
              value={weeklyCount}
              placeholder="0"
              $borderColor={COLOR.LIGHT}
              $textAlign="center"
              maxLength={2}
              required
            ></GCInput>
            <Unit>회</Unit>
          </DynamicDiv>
          <div></div>
          <DynamicDiv display="grid" col="1fr 32px 1fr">
            <Unit>총</Unit>
            <GCInput
              name="totalCount"
              value={totalCount}
              placeholder="0"
              $borderColor={COLOR.LIGHT}
              $textAlign="center"
              maxLength={2}
              required
            ></GCInput>
            <Unit>회</Unit>
          </DynamicDiv>
        </DynamicDiv>
      </GHWrapper>
      <GHWrapper>
        <GCInputHead>유효기간</GCInputHead>
        <DynamicDiv
          display="grid"
          col="1fr auto"
          gap="10px"
        >
          <GCInput
            name="expire"
            value={expire}
            placeholder="유효기간을 입력하세요. (ex. 30일)"
            $borderColor={COLOR.LIGHT}
            $textAlign="center"
            required
          ></GCInput>
          <Unit>일</Unit>
        </DynamicDiv>
      </GHWrapper>
      <GHWrapper>
        <GCInputHead>기본가</GCInputHead>
        <DynamicDiv
          display="grid"
          col="1fr auto"
          gap="10px"
        >
          <GCInput
            name="price"
            value={price.toLocaleString()}
            placeholder="가격을 입력하세요."
            $borderColor={COLOR.LIGHT}
            $textAlign="center"
            required
          ></GCInput>
          <Unit>원</Unit>
        </DynamicDiv>
      </GHWrapper>

      <ManagerPriceList dataList={data?.managerList} />
    </GWrapperSmallWidth>
  );
}

export default TicketInfo;
