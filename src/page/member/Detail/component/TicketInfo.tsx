import { useState, type ChangeEvent } from "react";
//
import {
  Content,
  Direction,
  Grid,
  InputLabel,
  Row,
  Text,
} from "../../../../common/common.style";
import { COLOR, WIDTH } from "../../../../common/theme";
import { convDateTime } from "../../../../common/util";
import CButton from "../../../../component/CButton";
import CCalendar from "../../../../component/CCalendar";
import CDropdown, {
  type CDropdownOption,
} from "../../../../component/CDropdown";
import { CInput } from "../../../../component/CInput";
import CRadio from "../../../../component/CRadio";
import CTooltip from "../../../../component/CTooltip";

function TicketInfo({
  data,
  setData,
}: {
  data: {
    ttid: string;
    mid: string;
    manager: string;
    format: string;
    lesson: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    remainCount: number;
    startDt: Date;
    endDt: Date;
    expire: number;
    state: string;
  };
  setData: (data: {
    ttid: string;
    mid: string;
    manager: string;
    format: string;
    lesson: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    remainCount: number;
    startDt: Date;
    endDt: Date;
    expire: number;
    state: string;
  }) => void;
}) {
  const TICKET_REGULAR_LIST: CDropdownOption<{
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    expire: number;
  }>[] = [
    {
      id: "reg_week1_month4_total8_60day",
      label: "[개인] 주 1회 | 월 4회 - 2개월 (총 8회)",
      weeklyCount: 1,
      monthlyCount: 4,
      totalCount: 8,
      expire: 60,
    },
    {
      id: "reg_week1_month8_total8_30day",
      label: "[그룹] 주 2회 | 월 8회 - 1개월 (총 8회)",
      weeklyCount: 2,
      monthlyCount: 8,
      totalCount: 8,
      expire: 30,
    },
  ];

  const TICKET_COUPON_LIST: CDropdownOption<{
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    expire: number;
  }>[] = [
    {
      id: "cpn_week0_momth5_total5_30day",
      label: "[개인] 월 5회 - 1개월 (총 5회)",
      weeklyCount: 0,
      monthlyCount: 5,
      totalCount: 5,
      expire: 30,
    },
    {
      id: "cpn_week0_momth5_total10_60day",
      label: "[그룹] 월 5회 - 2개월 (총 10회)",
      weeklyCount: 0,
      monthlyCount: 5,
      totalCount: 10,
      expire: 60,
    },
  ];

  const MANAGER_LIST: CDropdownOption[] = [
    {
      id: "manager id1",
      label: "이윤형",
    },
    {
      id: "manager id2",
      label: "유진욱",
    },
    {
      id: "manager id3",
      label: "니지카",
    },
  ];

  const [isShowStartTip, setIsShowStartTip] =
    useState(false);
  const [isShowEndTip, setIsShowEndTip] = useState(false);

  const format = data.format;
  const weeklyCount = data.weeklyCount;
  const monthlyCount = data.monthlyCount;
  const totalCount = data.totalCount;
  const remainCount = data.remainCount;
  const startDt = data.startDt;
  const endDt = data.endDt;
  const ticket =
    format === "REGULAR"
      ? TICKET_REGULAR_LIST.find((e) => e.id === data.ttid)
      : TICKET_COUPON_LIST.find((e) => e.id === data.ttid);
  const state = data.state;

  function changeFormat(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;

    setData({
      ...data,
      format: newValue,
      weeklyCount: 0,
      monthlyCount: 0,
      totalCount: 0,
    });
  }

  const [manager, setManager] =
    useState<CDropdownOption | null>(null);

  function handelTicketSelect(
    select: CDropdownOption<{
      weeklyCount: number;
      monthlyCount: number;
      totalCount: number;
      expire: number;
    }>,
  ) {
    const newData = {
      ...data,
      ttid: select.id,
      weeklyCount: select.weeklyCount,
      monthlyCount: select.monthlyCount,
      totalCount: select.totalCount,
      expire: data.expire,
      startDt: data.startDt,
      endDt: data.endDt,
    };

    /// add
    if (state === "") {
      const newEndDt = new Date(startDt);
      newEndDt.setDate(newEndDt.getDate() + select.expire);
      newData.endDt = newEndDt;
    }

    setData(newData);
  }

  function clickStartCalendar() {
    setIsShowStartTip(true);
  }

  function closeStartCalendar() {
    setIsShowStartTip(false);
  }

  function clickEndCalendar() {
    setIsShowEndTip(true);
  }

  function closeEndCalendar() {
    setIsShowEndTip(false);
  }

  function handleStartDateSelect(date: Date) {
    const newEndDt = new Date(date);
    newEndDt.setDate(
      date.getDate() + (ticket?.expire ?? 30),
    );

    setData({
      ...data,
      startDt: date,
      endDt: newEndDt,
    });

    closeStartCalendar();
  }

  function handleEndDateSelect(date: Date) {
    setData({
      ...data,
      endDt: date,
    });

    closeEndCalendar();
  }

  function handleManagerSelect(select: CDropdownOption) {
    setManager(select);
  }

  return (
    <Content $width={WIDTH.SMALL} $overflow="visible">
      <Grid>
        <Row>
          <InputLabel>종류</InputLabel>
          <CRadio
            name="format"
            value={format}
            onChange={changeFormat}
            option={[
              {
                label: "정규",
                value: "REGULAR",
              },
              {
                label: "쿠폰",
                value: "COUPON",
              },
            ]}
          />
        </Row>
        <Row>
          <InputLabel>레슨</InputLabel>
          <CDropdown
            selectedValue={ticket ?? null}
            placeholder="레슨을 선택하세요."
            optionList={
              format === "REGULAR"
                ? TICKET_REGULAR_LIST
                : TICKET_COUPON_LIST
            }
            onSelect={handelTicketSelect}
          />
        </Row>
        {state === "" ? (
          <Row>
            <InputLabel>횟수</InputLabel>
            <Grid $column="1fr auto 1fr">
              <Grid $column="repeat(3, 1fr)">
                <Text>
                  {format === "REGULAR" ? "주" : "월"}
                </Text>
                <CInput
                  name="weeklyCount"
                  value={
                    format === "REGULAR"
                      ? weeklyCount
                      : monthlyCount
                  }
                  placeholder="0"
                  $borderColor={COLOR.LIGHT}
                  $textAlign="center"
                  maxLength={2}
                  required
                  disabled
                />
                <Text>회</Text>
              </Grid>
              <Text>|</Text>
              <Grid $column="repeat(3, 1fr)">
                <Text>총</Text>
                <CInput
                  name="totalCount"
                  value={totalCount}
                  placeholder="0"
                  $borderColor={COLOR.LIGHT}
                  $textAlign="center"
                  maxLength={2}
                  required
                  disabled
                />
                <Text>회</Text>
              </Grid>
            </Grid>
          </Row>
        ) : (
          <Row>
            <InputLabel>횟수</InputLabel>
            <Grid $column="1fr auto 1fr">
              <Grid $column="repeat(3, 1fr)">
                <Text>잔여</Text>
                <CInput
                  name="remainCount"
                  value={remainCount}
                  placeholder="0"
                  $borderColor={COLOR.LIGHT}
                  $textAlign="center"
                  maxLength={2}
                  required
                />
                <Text>회</Text>
              </Grid>
              <Text>|</Text>
              <Grid $column="repeat(3, 1fr)">
                <Text>총</Text>
                <CInput
                  name="totalCount"
                  value={totalCount}
                  placeholder="0"
                  $borderColor={COLOR.LIGHT}
                  $textAlign="center"
                  maxLength={2}
                  required
                  disabled
                />
                <Text>회</Text>
              </Grid>
            </Grid>
          </Row>
        )}

        <Row>
          <InputLabel>유효기간</InputLabel>
          <Grid $column="1fr auto 1fr" $mobile="1fr">
            <CTooltip.Position>
              <CButton.Text
                $bgColor={COLOR.WHITE}
                onClick={clickStartCalendar}
              >
                <Text>{convDateTime(startDt)}</Text>
                <Text>📅</Text>
              </CButton.Text>

              {isShowStartTip && (
                <CTooltip.Content>
                  <CCalendar
                    title="유효기간 | 시작일"
                    current={startDt}
                    onClose={closeStartCalendar}
                    onSelect={handleStartDateSelect}
                  />
                </CTooltip.Content>
              )}
            </CTooltip.Position>
            <Text>~</Text>
            <CTooltip.Position>
              <CButton.Text
                $bgColor={COLOR.WHITE}
                onClick={clickEndCalendar}
              >
                <Text>{convDateTime(endDt)}</Text>
                <Text>📅</Text>
              </CButton.Text>

              {isShowEndTip && (
                <CTooltip.Content>
                  <CCalendar
                    title="유효기간 | 종료일"
                    current={endDt}
                    minDate={startDt}
                    onClose={closeEndCalendar}
                    onSelect={handleEndDateSelect}
                  />
                </CTooltip.Content>
              )}
            </CTooltip.Position>
          </Grid>
        </Row>
        <Direction>
          💡 유효기간은 최소 30일부터 설정할 수 있습니다.
        </Direction>
        <Row>
          <InputLabel>담당자</InputLabel>
          <CDropdown
            placeholder="담당자를 선택하세요."
            selectedValue={manager}
            optionList={MANAGER_LIST}
            onSelect={handleManagerSelect}
          />
        </Row>
      </Grid>
    </Content>
  );
}

export default TicketInfo;
