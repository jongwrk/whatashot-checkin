import { useState, type ChangeEvent } from "react";
//
import {
  Content,
  Direction,
  Grid,
  InputLabel,
  RightPanel,
  Row,
  Text,
} from "../../../common/common.style";
import { COLOR, WIDTH } from "../../../common/theme";
import { convDateTime } from "../../../common/util";
import CButton from "../../../component/CButton";
import CCalendar from "../../../component/CCalendar";
import CDropdown, {
  type CDropdownOption,
} from "../../../component/CDropdown";
import { CInput } from "../../../component/CInput";
import CModal from "../../../component/CModal";
import CRadio from "../../../component/CRadio";
import CTooltip from "../../../component/CTooltip";

function AddMemberTicketModal({
  onCancel,
  onAdd,
}: {
  onCancel: () => void;
  onAdd: (data: {
    tid: string;
    mid: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    startDate: Date;
    endDate: Date;
    expire: number;
  }) => void;
}) {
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

  const [isShowStartTip, setIsShowStartTip] =
    useState(false);
  const [isShowEndTip, setIsShowEndTip] = useState(false);
  const [format, setFormat] = useState("REGULAR");
  const [ticket, setTicket] = useState<CDropdownOption<{
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    expire: number;
  }> | null>(null);
  const [manager, setManager] =
    useState<CDropdownOption | null>(null);
  const [startDate, setStartDate] = useState<Date>(
    new Date(),
  );
  const [endDate, setEndDate] = useState<Date>(() => {
    const initValue = new Date();
    initValue.setDate(initValue.getDate() + 30);
    return initValue;
  });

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

  function changeFormat(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setFormat(newValue);
    setTicket(null);
  }

  function handelTicketSelect(
    select: CDropdownOption<{
      weeklyCount: number;
      monthlyCount: number;
      totalCount: number;
      expire: number;
    }>,
  ) {
    setTicket(select);

    const newDate = new Date(startDate);
    newDate.setDate(newDate.getDate() + select.expire);
    setEndDate(newDate);
  }

  function handleManagerSelect(select: CDropdownOption) {
    setManager(select);
  }

  function handleStartDateSelect(date: Date) {
    setStartDate(date);

    const newEndDate = new Date(date);
    newEndDate.setDate(
      date.getDate() + (ticket?.expire ?? 30),
    );
    setEndDate(newEndDate);
    closeStartCalendar();
  }

  function handleEndDateSelect(date: Date) {
    setEndDate(date);
    closeEndCalendar();
  }

  function handleAdd() {
    if (!ticket || !manager) {
      return;
    }

    // 두 날짜 간의 차이(밀리초)를 일(Day) 단위로 변환
    const diffTime =
      endDate.getTime() - startDate.getTime();
    const diffDate =
      Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const data: {
      tid: string;
      mid: string;
      weeklyCount: number;
      monthlyCount: number;
      totalCount: number;
      startDate: Date;
      endDate: Date;
      expire: number;
    } = {
      tid: ticket.id,
      mid: manager.id,
      weeklyCount: ticket.weeklyCount,
      monthlyCount: ticket.monthlyCount,
      totalCount: ticket.totalCount,
      startDate,
      endDate,
      expire: diffDate,
    };

    onAdd(data);
  }

  return (
    <CModal
      title="회원상세 | 회원권 추가"
      overflow="visible"
    >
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
              selectedValue={ticket}
              placeholder="레슨을 선택하세요."
              optionList={
                format === "REGULAR"
                  ? TICKET_REGULAR_LIST
                  : TICKET_COUPON_LIST
              }
              onSelect={handelTicketSelect}
            />
          </Row>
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
                      ? (ticket?.weeklyCount ?? 0)
                      : (ticket?.monthlyCount ?? 0)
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
                  value={ticket?.totalCount ?? 0}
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
          <Row>
            <InputLabel>유효기간</InputLabel>
            <Grid $column="1fr auto 1fr">
              <CTooltip.Position>
                <CButton.Text
                  $bgColor={COLOR.WHITE}
                  onClick={clickStartCalendar}
                >
                  <Text>{convDateTime(startDate)}</Text>
                  <Text>📅</Text>
                </CButton.Text>

                {isShowStartTip && (
                  <CTooltip.Content>
                    <CCalendar
                      title="유효기간 | 시작일"
                      current={startDate}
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
                  <Text>{convDateTime(endDate)}</Text>
                  <Text>📅</Text>
                </CButton.Text>

                {isShowEndTip && (
                  <CTooltip.Content>
                    <CCalendar
                      title="유효기간 | 종료일"
                      current={endDate}
                      minDate={startDate}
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

      <RightPanel>
        <CButton.Border
          $borderColor={COLOR.GREY}
          onClick={onCancel}
        >
          취소
        </CButton.Border>
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={handleAdd}
        >
          추가
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddMemberTicketModal;
