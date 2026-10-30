import { useState, type ChangeEvent } from "react";
//
import { Timestamp } from "firebase/firestore";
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
import { TICKET_LESSON_TEXT } from "../../../../constant/ticket";
import type { IMemberTicket } from "../../../../model/member";
import { useManagerStore } from "../../../../store/manager";
import { useTicketStore } from "../../../../store/ticket";
import type { TicketFormatType } from "../../../../type/ticket";

function TicketInfo({
  data,
  setData,
}: {
  data: IMemberTicket;
  setData: (data: IMemberTicket) => void;
}) {
  const managerList = useManagerStore(
    (state) => state.managerList,
  );

  const ticketList = useTicketStore(
    (state) => state.ticketList,
  );

  const TICKET_REGULAR_LIST: CDropdownOption<{
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    duration: number;
  }>[] =
    ticketList
      ?.filter((ticket) => ticket.format === "REGULAR")
      ?.map((ticket) => ({
        id: ticket.id ?? "",
        label: `[${TICKET_LESSON_TEXT[ticket.lesson ?? ""]}] 주 ${ticket.weeklyCount}회 - ${(ticket.duration ?? 30) / 30}개월 (총 ${ticket.totalCount ?? 0}회)`,
        weeklyCount: ticket.weeklyCount ?? 0,
        monthlyCount: 0,
        totalCount: ticket.totalCount ?? 0,
        duration: ticket.duration ?? 30,
      })) ?? [];

  const TICKET_COUPON_LIST: CDropdownOption<{
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    duration: number;
  }>[] =
    ticketList
      ?.filter((ticket) => ticket.format === "COUPON")
      ?.map((ticket) => ({
        id: ticket.id ?? "",
        label: `[${TICKET_LESSON_TEXT[ticket.lesson ?? ""]}] 월 ${ticket.monthlyCount}회 - ${(ticket.duration ?? 30) / 30}개월 (총 ${ticket.totalCount ?? 0}회)`,
        weeklyCount: ticket.weeklyCount ?? 0,
        monthlyCount: 0,
        totalCount: ticket.totalCount ?? 0,
        duration: ticket.duration ?? 30,
      })) ?? [];

  const [isShowStartTip, setIsShowStartTip] =
    useState(false);
  const [isShowEndTip, setIsShowEndTip] = useState(false);

  const format = data.format;
  const weeklyCount = data.weeklyCount;
  const monthlyCount = data.monthlyCount;
  const totalCount = data.totalCount;
  const remainCount = data.remainCount;
  const startDt = data.startDt!.toDate();
  const endDt = data.endDt!.toDate();
  const mid = data.mid;
  const manager = data.manager;
  const ticket =
    ticketList?.find((ticket) => ticket.id === data.tid) ??
    null;
  const state = data.state;

  function changeFormat(e: ChangeEvent<HTMLInputElement>) {
    if (state === "CLOSE" || state === "EXPIRE") {
      return;
    }

    const newValue = e.target.value as TicketFormatType;

    setData({
      ...data,
      format: newValue,
      tid: "",
      weeklyCount: 0,
      monthlyCount: 0,
      totalCount: 0,
    });
  }

  function handelTicketSelect(
    select: CDropdownOption<{
      weeklyCount: number;
      monthlyCount: number;
      totalCount: number;
      duration: number;
    }>,
  ) {
    const newData = {
      ...data,
      tid: select.id,
      weeklyCount: select.weeklyCount,
      monthlyCount: select.monthlyCount,
      totalCount: select.totalCount,
      startDt: data.startDt,
      endDt: data.endDt,
    };

    /// add
    if (!state) {
      const newEndDt = new Date(
        startDt.getFullYear(),
        startDt.getMonth(),
        startDt.getDate() + select.duration,
      );

      newData.startDt = Timestamp.fromDate(startDt);
      newData.endDt = Timestamp.fromDate(newEndDt);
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
      date.getDate() + (ticket?.duration ?? 30),
    );

    setData({
      ...data,
      startDt: Timestamp.fromDate(date),
      endDt: Timestamp.fromDate(newEndDt),
    });

    closeStartCalendar();
  }

  function handleEndDateSelect(date: Date) {
    setData({
      ...data,
      endDt: Timestamp.fromDate(date),
    });

    closeEndCalendar();
  }

  function handleManagerSelect(select: CDropdownOption) {
    setData({
      ...data,
      mid: select.id,
      manager: select.label,
    });
  }

  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setData({
      ...data,
      remainCount: Number(newInput),
    });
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
            disabled={
              state === "CLOSE" || state === "EXPIRE"
            }
          />
        </Row>
        <Row>
          <InputLabel>레슨</InputLabel>
          <CDropdown
            selectedValue={{
              id: ticket?.id ?? "",
              label: ticket
                ? `[${TICKET_LESSON_TEXT[ticket?.lesson ?? "GROUP"]}] ${ticket?.format === "REGULAR" ? "주" : "월"} ${ticket?.weeklyCount}회 - ${(ticket?.duration ?? 30) / 30}개월 (총 ${ticket?.totalCount ?? 0}회)`
                : "",
              weeklyCount: ticket?.weeklyCount ?? 0,
              monthlyCount: ticket?.monthlyCount ?? 0,
              totalCount: ticket?.totalCount ?? 0,
              duration: ticket?.duration ?? 30,
            }}
            placeholder="레슨을 선택하세요."
            optionList={
              format === "REGULAR"
                ? TICKET_REGULAR_LIST
                : TICKET_COUPON_LIST
            }
            onSelect={handelTicketSelect}
            disabled={
              state === "CLOSE" || state === "EXPIRE"
            }
          />
        </Row>
        {!state ? (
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
                  onChange={changeInput}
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
        )}

        <Row>
          <InputLabel>유효기간</InputLabel>
          <Grid $column="1fr auto 1fr" $mobile="1fr">
            <CTooltip.Position>
              <CButton.Text
                $bgColor={
                  state === "CLOSE" || state === "EXPIRE"
                    ? COLOR.DISABLED
                    : COLOR.WHITE
                }
                onClick={clickStartCalendar}
                disabled={
                  state === "CLOSE" || state === "EXPIRE"
                }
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
                $bgColor={
                  state === "CLOSE" || state === "EXPIRE"
                    ? COLOR.DISABLED
                    : COLOR.WHITE
                }
                onClick={clickEndCalendar}
                disabled={
                  state === "CLOSE" || state === "EXPIRE"
                }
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
            selectedValue={{
              id: mid ?? "",
              label: manager ?? "",
            }}
            optionList={
              managerList?.map((manager) => ({
                id: manager.id ?? "",
                label: manager.name ?? "",
              })) ?? []
            }
            onSelect={handleManagerSelect}
            disabled={
              state === "CLOSE" || state === "EXPIRE"
            }
          />
        </Row>
      </Grid>
    </Content>
  );
}

export default TicketInfo;
