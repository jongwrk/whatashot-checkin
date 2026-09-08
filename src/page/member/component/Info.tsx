import { useState, type ChangeEvent } from "react";
import styled from "styled-components";
import {
  Grid,
  InputLabel,
  Row,
  StackPanel,
} from "../../../common/common.style";
import {
  DAY_TEXT,
  GENDER_LIST,
} from "../../../common/constant";
import {
  DEVICE,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import type { DayType } from "../../../common/type";
import CDropdown, {
  type CDropdownOption,
} from "../../../component/CDropdown";
import { CInput } from "../../../component/CInput";
import CRadio from "../../../component/CRadio";
import CToggle from "../../../component/CToggle";

const HalfGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: ${SPACING.S};

  ${DEVICE.MOBILE} {
    display: flex;
    flex-direction: column;
    grid-template-columns: auto;
    gap: ${SPACING.XS};
  }
`;

const VLine = styled.hr`
  color: white;

  ${DEVICE.MOBILE} {
    display: none;
  }
`;

const Memo = styled.textarea`
  border: 0;
  outline: 0;
  height: 76px;
  resize: none;
  border-radius: ${RADIUS};
  padding: ${SPACING.S};

  ${DEVICE.MOBILE} {
    height: 60px;
  }
`;

function Info({
  data,
}: {
  data?: {
    name: string;
    gender: string;
    phone: string;
    memo: string;
    manager: string;
    targetDayList: string[];
  };
}) {
  const DAY_LIST: DayType[] = [
    "MON",
    "TUE",
    "WED",
    "THU",
    "FRI",
    "SAT",
    "SUN",
  ];

  const [name, setName] = useState(data?.name ?? "");
  const [gender, setGender] = useState(
    data?.gender ?? "MALE",
  );
  const [phone, setPhone] = useState(data?.phone ?? "");
  const [memo, setMemo] = useState(data?.memo ?? "");
  const [manager, setManager] =
    useState<CDropdownOption | null>({
      id: "manager id",
      label: data?.manager ?? "",
    });
  const [targetDayList, setTargetDayList] = useState(
    data?.targetDayList ?? [],
  );

  function inputName(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setName(newValue);
  }

  function changeGender(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setGender(newValue);
  }

  function inputMemo(e: ChangeEvent<HTMLTextAreaElement>) {
    const newValue = e.target.value;
    setMemo(newValue);
  }

  function inputPhone(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setPhone(newValue);
  }

  function handleToggle(value: string) {
    setTargetDayList((prev) =>
      prev.includes(value)
        ? prev.filter((e) => e !== value)
        : [...prev, value],
    );
  }

  return (
    <HalfGrid>
      <StackPanel>
        <Row>
          <InputLabel>이름</InputLabel>
          <CInput
            name="name"
            value={name}
            onChange={inputName}
            placeholder="이름을 입력하세요."
          />
        </Row>
        <Row>
          <InputLabel>성별</InputLabel>
          <CRadio
            name="gender"
            value={gender}
            onChange={changeGender}
            option={GENDER_LIST}
          />
        </Row>
        <Row>
          <InputLabel>메모</InputLabel>
          <Memo
            name="memo"
            value={memo}
            onChange={inputMemo}
            placeholder="메모를 작성하세요."
          />
        </Row>
      </StackPanel>
      <VLine />
      <StackPanel>
        <Row>
          <InputLabel>연락처</InputLabel>
          <CInput
            name="phone"
            value={phone}
            onChange={inputPhone}
            placeholder="연락처를 입력하세요."
          />
        </Row>
        <Row>
          <InputLabel>담당자</InputLabel>
          <CDropdown
            selectedValue={manager}
            onSelect={() => {
              setManager(null);
            }}
            optionList={[]}
          />
        </Row>
        <Row>
          <InputLabel>출석요일</InputLabel>
          <Grid $column="repeat(5, 1fr)">
            {DAY_LIST.map((day, index) => (
              <CToggle
                key={index}
                label={DAY_TEXT[day]}
                value={day}
                selected={targetDayList.includes(day)}
                onClick={handleToggle}
              />
            ))}
          </Grid>
        </Row>
      </StackPanel>
    </HalfGrid>
  );
}

export default Info;
