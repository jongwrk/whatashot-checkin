import { useEffect, type ChangeEvent } from "react";
import styled from "styled-components";
//
import { useShallow } from "zustand/shallow";
import {
  Grid,
  InputLabel,
  Row,
  StackPanel,
} from "../../../common/common.style";
import {
  DEVICE,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import { formatPhone } from "../../../common/util";
import CDropdown from "../../../component/CDropdown";
import { CInput } from "../../../component/CInput";
import CRadio from "../../../component/CRadio";
import CToggle from "../../../component/CToggle";
import {
  DAY_LIST,
  DAY_TEXT,
  GENDER_LIST,
} from "../../../constant/common";
import type { IMember } from "../../../model/member";
import { useManagerStore } from "../../../store/manager";
import type {
  DayType,
  GenderType,
} from "../../../type/common";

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
  setData,
}: {
  data: IMember | null;
  setData: (data: IMember | null) => void;
}) {
  const { managerList, getManagerList } = useManagerStore(
    useShallow((state) => ({
      managerList: state.managerList,
      getManagerList: state.getManagerList,
    })),
  );

  const name = data?.name ?? "";
  const gender = data?.gender ?? "";
  const phone = data?.phone ?? "";
  const memo = data?.memo ?? "";
  const manager = {
    id: data?.mid ?? "",
    label:
      managerList?.find(
        (manager) => manager.id === data?.mid,
      )?.name ?? "-",
  };
  const targetDayList = data?.targetDayList ?? [];

  function inputName(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setData({ ...data!, name: newValue });
  }

  function changeGender(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value as GenderType;
    setData({ ...data!, gender: newValue });
  }

  function inputMemo(e: ChangeEvent<HTMLTextAreaElement>) {
    const newValue = e.target.value;
    setData({ ...data!, memo: newValue });
  }

  function inputPhone(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    const formatted = formatPhone(newValue);
    setData({ ...data!, phone: formatted });
  }

  function handleToggle(value: string) {
    let newList = [];
    if (data?.targetDayList?.includes(value as DayType)) {
      newList = data.targetDayList.filter(
        (e) => e !== value,
      );
    } else {
      newList = [
        ...(data?.targetDayList ?? []),
        value as DayType,
      ];
    }

    setData({ ...data!, targetDayList: newList });
  }

  useEffect(() => {
    if (!managerList) {
      getManagerList();
    }
  }, [managerList]);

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
            maxLength={13}
          />
        </Row>
        <Row>
          <InputLabel>담당자</InputLabel>
          <CDropdown
            selectedValue={manager}
            onSelect={({ id }) => {
              setData({ ...data!, mid: id });
            }}
            optionList={
              managerList?.map((manager) => ({
                id: manager?.id ?? "",
                label: manager?.name ?? "",
              })) ?? []
            }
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
                selected={targetDayList!.includes(day)}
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
