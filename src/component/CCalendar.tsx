import { transparentize } from "polished";
import { useState } from "react";
import styled from "styled-components";
import {
  Grid,
  SubTitle,
  Text,
} from "../common/common.style";
import { COLOR, FONTSIZE, SPACING } from "../common/theme";
import CButton from "./CButton";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.L};
`;

const DayGrid = styled(Grid)`
  grid-template-columns: repeat(7, 1fr);
  gap: ${SPACING.L};
  text-align: center;
`;

const DayCell = styled.div<{
  $isCurrentMonth?: boolean;
  $isSelected?: boolean;
  $isDisabled?: boolean;
}>`
  height: 28px;
  width: 28px;
  display: flex;
  align-items: center;
  justify-content: center;

  font-size: ${FONTSIZE.S};

  color: ${({ $isCurrentMonth, $isSelected }) =>
    $isSelected
      ? COLOR.WHITE
      : $isCurrentMonth
        ? COLOR.GREY
        : COLOR.LIGHT};

  background-color: ${({
    $isCurrentMonth,
    $isSelected,
    $isDisabled,
  }) =>
    !$isCurrentMonth
      ? "transparent"
      : $isDisabled
        ? transparentize(0.7, COLOR.GREY)
        : $isSelected
          ? COLOR.PRIMARY
          : "transparent"};

  border-radius: ${({ $isSelected, $isDisabled }) =>
    $isSelected || $isDisabled ? "50%" : "none"};

  cursor: ${({ $isCurrentMonth, $isDisabled }) =>
    $isCurrentMonth && $isDisabled ? "default" : "pointer"};
`;

const EmptyCell = styled.div`
  height: 32px;
`;

function CCalendar({
  title,
  current,
  minDate,
  disabled,
  onSelect,
  onClose,
}: {
  title: string;
  current: Date;
  minDate?: Date;
  disabled?: boolean;
  onSelect: (date: Date) => void;
  onClose: () => void;
}) {
  const DAY_LIST = [
    "일",
    "월",
    "화",
    "수",
    "목",
    "금",
    "토",
  ];

  const [selectedDate, setSelectedDate] = useState<Date>(
    new Date(current),
  );

  const [currentDate, setCurrentDate] = useState<Date>(
    new Date(current),
  );

  const YEAR = currentDate.getFullYear();
  const MONTH = currentDate.getMonth();

  const MINDATE = minDate
    ? new Date(
        minDate.getFullYear(),
        minDate.getMonth(),
        minDate.getDate() + 30,
      )
    : null;

  const FIRSTDAY_IN_MONTH = new Date(
    YEAR,
    MONTH,
    1,
  ).getDay();
  const LASTDAY_IN_MONTH = new Date(
    YEAR,
    MONTH + 1,
    0,
  ).getDate();
  const PREV_MONTH_LASTDAY = new Date(
    YEAR,
    MONTH,
    0,
  ).getDate();

  const dateList = [];

  for (let i = FIRSTDAY_IN_MONTH - 1; i >= 0; i--) {
    dateList.push({
      date: PREV_MONTH_LASTDAY - i,
      isCurrentMonth: false,
      isNext: false,
    });
  }

  for (let i = 1; i <= LASTDAY_IN_MONTH; i++) {
    dateList.push({
      date: i,
      isCurrentMonth: true,
      isNext: false,
    });
  }

  const remainingDaysInWeek =
    (7 - (dateList.length % 7)) % 7;

  for (let i = 1; i <= remainingDaysInWeek; i++) {
    dateList.push({
      date: i,
      isCurrentMonth: false,
      isNext: true,
    });
  }

  function clickNextMonth() {
    setCurrentDate(
      (prev) =>
        new Date(
          prev.getFullYear(),
          prev.getMonth() + 1,
          1,
        ),
    );
  }

  function clickPrevMonth() {
    setCurrentDate(
      (prev) =>
        new Date(
          prev.getFullYear(),
          prev.getMonth() - 1,
          1,
        ),
    );
  }

  function handleDateClick(
    day: number,
    isCurrentMonth: boolean,
    isNext: boolean,
  ) {
    let targetYear = YEAR;
    let targetMonth = MONTH;

    if (!isCurrentMonth) {
      if (isNext) {
        targetMonth += 1;
      } else {
        targetMonth -= 1;
      }

      setCurrentDate(new Date(targetYear, targetMonth, 1));
      return;
    }

    const newSelected = new Date(
      targetYear,
      targetMonth,
      day,
    );

    if (MINDATE) {
      const selectedTime = new Date(
        newSelected.getFullYear(),
        newSelected.getMonth(),
        newSelected.getDate(),
      ).getTime();

      const minTime = new Date(
        MINDATE.getFullYear(),
        MINDATE.getMonth(),
        MINDATE.getDate(),
      ).getTime();

      if (selectedTime < minTime) {
        return;
      }
    }

    setSelectedDate(newSelected);
    onSelect(newSelected);
  }

  function validSelected(
    day: number,
    isCurrentMonth: boolean,
    isNext: boolean,
  ) {
    let targetYear = YEAR;
    let targetMonth = MONTH;

    if (!isCurrentMonth) {
      if (isNext) {
        targetMonth += 1;
      } else {
        targetMonth -= 1;
      }
    }

    const targetDate = new Date(
      targetYear,
      targetMonth,
      day,
    );

    return (
      targetDate.getFullYear() ===
        selectedDate.getFullYear() &&
      targetDate.getMonth() === selectedDate.getMonth() &&
      targetDate.getDate() === selectedDate.getDate()
    );
  }

  return (
    <Container>
      <SubTitle>{title}</SubTitle>
      <Grid $column="repeat(4, 1fr)">
        <CButton.Normal onClick={clickPrevMonth}>
          ◀️
        </CButton.Normal>
        <Text $align="right">{YEAR}년</Text>
        <Text $align="left">{MONTH + 1}월</Text>
        <CButton.Normal onClick={clickNextMonth}>
          ▶️
        </CButton.Normal>
      </Grid>

      <DayGrid>
        {DAY_LIST.map((day, index) => (
          <Text key={index} $size={FONTSIZE.XS}>
            {day}
          </Text>
        ))}
      </DayGrid>

      <DayGrid>
        {dateList.length < 35 &&
          Array.from({ length: 7 }).map((_, index) => (
            <EmptyCell key={`empty-start-${index}`} />
          ))}

        {dateList.map((item, index) => {
          let targetYear = YEAR;
          let targetMonth = MONTH;

          if (!item.isCurrentMonth) {
            if (item.isNext) {
              targetMonth += 1;
            } else {
              targetMonth -= 1;
            }
          }

          const cellDate = new Date(
            targetYear,
            targetMonth,
            item.date,
          );

          const isDisabled =
            item.isCurrentMonth && MINDATE
              ? cellDate.getTime() <
                new Date(
                  MINDATE.getFullYear(),
                  MINDATE.getMonth(),
                  MINDATE.getDate(),
                ).getTime()
              : false;

          const isSelected = validSelected(
            item.date,
            item.isCurrentMonth,
            item.isNext,
          );

          return (
            <DayCell
              key={index}
              $isSelected={isSelected}
              $isCurrentMonth={item.isCurrentMonth}
              $isDisabled={isDisabled}
              onClick={() =>
                handleDateClick(
                  item.date,
                  item.isCurrentMonth,
                  item.isNext,
                )
              }
            >
              {item.date}
            </DayCell>
          );
        })}

        {dateList.length < 42 &&
          Array.from({ length: 7 }).map((_, index) => (
            <EmptyCell key={`empty-end-${index}`} />
          ))}
      </DayGrid>

      <CButton.Normal
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClose}
      >
        닫기
      </CButton.Normal>
    </Container>
  );
}

export default CCalendar;
