import { useState } from "react";
import type { ITicketInfo } from "..";
import {
  CInput,
  CInputHead,
  HorizonWrapper,
  WrapperSmallWidth,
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
    data?.weeklyCount,
  );
  const [totalCount, setTotalCount] = useState(
    data?.totalCount,
  );
  const [expire, setExpire] = useState(data?.expire);
  const [price, setPrice] = useState(data?.price);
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
    <WrapperSmallWidth>
      <HorizonWrapper>
        <CInputHead>종류</CInputHead>
        <CRadio
          name="type"
          value={type}
          onChange={changeType}
          $bgColor={COLOR.WHITE}
          $borderColor={COLOR.GREY}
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
      </HorizonWrapper>
      <HorizonWrapper>
        <CInputHead>횟수</CInputHead>
        <DynamicDiv
          display="grid"
          col="1fr auto 1fr"
          gap={SPACING.M}
        >
          <DynamicDiv display="grid" col="1fr 32px 1fr">
            <Unit>주</Unit>
            <CInput
              name="weeklyCount"
              value={weeklyCount}
              $borderColor={COLOR.GREY}
              $textAlign="center"
              maxLength={2}
              required
            ></CInput>
            <Unit>회</Unit>
          </DynamicDiv>
          <div></div>
          <DynamicDiv display="grid" col="1fr 32px 1fr">
            <Unit>총</Unit>
            <CInput
              name="weeklyCount"
              value={weeklyCount}
              $borderColor={COLOR.GREY}
              $textAlign="center"
              maxLength={2}
              required
            ></CInput>
            <Unit>회</Unit>
          </DynamicDiv>
        </DynamicDiv>
      </HorizonWrapper>
      <HorizonWrapper>
        <CInputHead>유효기간</CInputHead>
        <DynamicDiv
          display="grid"
          col="1fr auto"
          gap="10px"
        >
          <CInput
            name="expire"
            value={expire}
            $borderColor={COLOR.GREY}
            $textAlign="center"
            required
          ></CInput>
          <Unit>일</Unit>
        </DynamicDiv>
      </HorizonWrapper>
      <HorizonWrapper>
        <CInputHead>기본가</CInputHead>
        <DynamicDiv
          display="grid"
          col="1fr auto"
          gap="10px"
        >
          <CInput
            name="price"
            value={price}
            $borderColor={COLOR.GREY}
            $textAlign="center"
            required
          ></CInput>
          <Unit>원</Unit>
        </DynamicDiv>
      </HorizonWrapper>

      <ManagerPriceList dataList={data?.managerList} />
    </WrapperSmallWidth>
  );
}

export default TicketInfo;
