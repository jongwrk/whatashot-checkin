import React, { useState } from "react";
import styled from "styled-components";

interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

interface TicketCalendarProps {
  initialRange?: DateRange;
  onSelectRange?: (range: DateRange) => void;
  onClose?: () => void;
}

export const TicketCalendar: React.FC<
  TicketCalendarProps
> = ({ initialRange, onSelectRange, onClose }) => {
  const [currentDate, setCurrentDate] = useState(
    new Date(),
  );
  const [range, setRange] = useState<DateRange>(
    initialRange || { startDate: null, endDate: null },
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(
    year,
    month + 1,
    0,
  ).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(year, month, day);
    let newRange: DateRange;

    // 1. 아직 시작일이 없거나, 이미 시작일과 종료일이 모두 선택된 경우 -> 새 시작일로 설정
    if (
      !range.startDate ||
      (range.startDate && range.endDate)
    ) {
      newRange = { startDate: clickedDate, endDate: null };
    }
    // 2. 시작일만 선택되어 있는 경우
    else {
      // 선택한 날짜가 시작일보다 빠른 경우 -> 시작일을 선택한 날짜로 변경
      if (clickedDate < range.startDate) {
        newRange = {
          startDate: clickedDate,
          endDate: null,
        };
      }
      // 선택한 날짜가 시작일과 같거나 이후인 경우 -> 정상적으로 종료일 설정
      else {
        newRange = {
          startDate: range.startDate,
          endDate: clickedDate,
        };
      }
    }

    setRange(newRange);
    if (onSelectRange) {
      onSelectRange(newRange);
    }
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      today.getFullYear() === year &&
      today.getMonth() === month &&
      today.getDate() === day
    );
  };

  const isStartDate = (day: number) => {
    if (!range.startDate) return false;
    return (
      range.startDate.getFullYear() === year &&
      range.startDate.getMonth() === month &&
      range.startDate.getDate() === day
    );
  };

  const isEndDate = (day: number) => {
    if (!range.endDate) return false;
    return (
      range.endDate.getFullYear() === year &&
      range.endDate.getMonth() === month &&
      range.endDate.getDate() === day
    );
  };

  const isInRange = (day: number) => {
    if (!range.startDate || !range.endDate) return false;
    const targetDate = new Date(year, month, day);
    return (
      targetDate > range.startDate &&
      targetDate < range.endDate
    );
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "선택되지 않음";
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(
      date.getDate(),
    ).padStart(2, "0")}`;
  };

  return (
    <Container>
      <Header>
        <NavButton onClick={handlePrevMonth}>
          &lt;
        </NavButton>
        <Title>{`${year}년 ${month + 1}월`}</Title>
        <NavButton onClick={handleNextMonth}>
          &gt;
        </NavButton>
      </Header>

      <WeekGrid>
        {["일", "월", "화", "수", "목", "금", "토"].map(
          (day) => (
            <WeekDay key={day}>{day}</WeekDay>
          ),
        )}
      </WeekGrid>

      <DaysGrid>
        {Array.from({ length: firstDayOfWeek }).map(
          (_, index) => (
            <EmptyCell key={`empty-${index}`} />
          ),
        )}
        {Array.from({ length: daysInMonth }).map(
          (_, index) => {
            const day = index + 1;
            const isStart = isStartDate(day);
            const isEnd = isEndDate(day);
            const isBetween = isInRange(day);

            return (
              <DayCell
                key={day}
                $isBetween={isBetween}
                $isStart={isStart}
                $isEnd={isEnd}
              >
                <DayButton
                  $isToday={isToday(day)}
                  $isStart={isStart}
                  $isEnd={isEnd}
                  onClick={() => handleDateClick(day)}
                >
                  {day}
                </DayButton>
              </DayCell>
            );
          },
        )}
      </DaysGrid>

      <SelectedInfo>
        <InfoItem>
          <InfoLabel>시작일</InfoLabel>
          <InfoValue>
            {formatDate(range.startDate)}
          </InfoValue>
        </InfoItem>
        <Divider>~</Divider>
        <InfoItem>
          <InfoLabel>종료일</InfoLabel>
          <InfoValue>{formatDate(range.endDate)}</InfoValue>
        </InfoItem>
      </SelectedInfo>

      <Footer>
        <CloseButton onClick={onClose}>닫기</CloseButton>
      </Footer>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  width: 320px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  padding: 20px;
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const Title = styled.h2`
  font-size: 16px;
  font-weight: 600;
  color: #111111;
  margin: 0;
`;

const NavButton = styled.button`
  background: none;
  border: none;
  font-size: 16px;
  cursor: pointer;
  padding: 4px 8px;
  color: #666666;
  border-radius: 4px;

  &:hover {
    background-color: #f5f5f5;
  }
`;

const WeekGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  margin-bottom: 8px;
`;

const WeekDay = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: #888888;
  padding: 4px 0;
`;

const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 4px;
`;

const EmptyCell = styled.div``;

const DayCell = styled.div<{
  $isBetween?: boolean;
  $isStart?: boolean;
  $isEnd?: boolean;
}>`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${({ $isBetween }) =>
    $isBetween ? "#e6f7ff" : "transparent"};
  border-top-left-radius: ${({ $isStart }) =>
    $isStart ? "50%" : "0"};
  border-bottom-left-radius: ${({ $isStart }) =>
    $isStart ? "50%" : "0"};
  border-top-right-radius: ${({ $isEnd }) =>
    $isEnd ? "50%" : "0"};
  border-bottom-right-radius: ${({ $isEnd }) =>
    $isEnd ? "50%" : "0"};
`;

const DayButton = styled.button<{
  $isToday?: boolean;
  $isStart?: boolean;
  $isEnd?: boolean;
}>`
  width: 100%;
  aspect-ratio: 1;
  background-color: ${({ $isStart, $isEnd }) =>
    $isStart || $isEnd ? "#1890ff" : "transparent"};
  color: ${({ $isStart, $isEnd, $isToday }) =>
    $isStart || $isEnd
      ? "#ffffff"
      : $isToday
        ? "#1890ff"
        : "#333333"};
  font-weight: ${({ $isStart, $isEnd, $isToday }) =>
    $isStart || $isEnd || $isToday ? "600" : "400"};
  border: ${({ $isToday, $isStart, $isEnd }) =>
    $isToday && !$isStart && !$isEnd
      ? "1px solid #1890ff"
      : "none"};
  border-radius: 50%;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ $isStart, $isEnd }) =>
      $isStart || $isEnd ? "#1890ff" : "#f0f0f0"};
  }
`;

const SelectedInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
  padding: 10px 12px;
  background-color: #fafafa;
  border-radius: 8px;
`;

const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const InfoLabel = styled.span`
  font-size: 11px;
  color: #888888;
`;

const InfoValue = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #333333;
`;

const Divider = styled.span`
  color: #cccccc;
  font-weight: 600;
`;

const Footer = styled.div`
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
`;

const CloseButton = styled.button`
  width: 100%;
  padding: 10px 0;
  background-color: #f5f5f5;
  color: #333333;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #e8e8e8;
  }
`;
