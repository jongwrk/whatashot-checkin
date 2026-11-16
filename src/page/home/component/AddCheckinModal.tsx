import { useRef, useState, type ChangeEvent } from "react";
//
import {
  Content,
  Panel,
  RightPanel,
  Text,
} from "../../../common/common.style";
import {
  COLOR,
  FONTSIZE,
  SPACING,
  WIDTH,
} from "../../../common/theme";
import { formatPhone } from "../../../common/util";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";
import CEmpty from "../../../component/CEmpty";
import CModal from "../../../component/CModal";
import CSearch from "../../../component/CSearch";
import {
  DAY_TEXT,
  GENDER_TEXT,
} from "../../../constant/common";
import {
  MEMBER_STATE_COLOR,
  MEMBER_STATE_TEXT,
} from "../../../constant/member";
import type { IMember } from "../../../model/member";
import { useHomeStore } from "../../../store/home";

function AddCheckinModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (selectList: IMember[]) => void;
}) {
  const searchCheckinableList = useHomeStore(
    (state) => state.searchCheckinableList,
  );

  const refInput = useRef<HTMLInputElement>(null);

  const [input, setInput] = useState("");
  const [searchList, setSearchList] = useState<IMember[]>(
    [],
  );
  const [selectList, setSelectList] = useState<IMember[]>(
    [],
  );

  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setInput(newInput);
  }

  async function handleSearch(keyword: string) {
    if (!keyword) {
      return;
    }

    const enableMemberList =
      await searchCheckinableList(keyword);

    setSearchList(enableMemberList ?? []);
  }

  async function search() {
    if (input) {
      if (searchList) {
        setSearchList([]);
      }

      if (selectList) {
        setSelectList([]);
      }

      await handleSearch(input);

      setInput("");
      refInput.current?.blur();
    }
  }

  function clickCard(current: IMember) {
    setSelectList((prev) => {
      if (prev.includes(current)) {
        return prev.filter((e) => e !== current);
      }

      if (prev.length >= 10) {
        return prev;
      }

      return [...prev, current];
    });
  }

  function keydownEnter(
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Enter") {
      search();
    }
  }

  function clickSearch() {
    search();
  }

  return (
    <CModal title="출석 추가">
      <CSearch
        ref={refInput}
        value={input}
        $borderColor={COLOR.LIGHT}
        placeholder="회원 검색"
        onChange={changeInput}
        onClick={clickSearch}
        onKeyDown={keydownEnter}
      />

      <Content $width={WIDTH.MEDIUM}>
        {searchList.length > 0 ? (
          searchList.map((data, index) => (
            <CCard.Select
              column="repeat(3, 1fr)"
              key={index}
              isSelected={selectList.includes(data)}
              onClick={() => clickCard(data)}
            >
              <Panel>
                <Text $align="left">
                  {data.name ?? ""}
                  <CBadge>
                    {GENDER_TEXT[data.gender ?? ""]}
                  </CBadge>
                </Text>
                <Text $align="left">
                  {formatPhone(data.phone ?? "-")}
                </Text>
              </Panel>
              <CBadge
                $color={
                  MEMBER_STATE_COLOR[
                    data.state ?? "UNKNOWN"
                  ]
                }
                $size={FONTSIZE.S}
                $padding={SPACING.S}
              >
                {MEMBER_STATE_TEXT[data.state ?? "UNKNOWN"]}
              </CBadge>
              <Panel>
                <Text $align="left">출석 요일</Text>
                <Text $align="left">
                  {data.targetDayList
                    ?.map((day) => DAY_TEXT[day])
                    .join(", ")}
                </Text>
              </Panel>
            </CCard.Select>
          ))
        ) : (
          <CEmpty>
            💡 출석을 추가할 회원을 검색하세요.
          </CEmpty>
        )}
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
          onClick={() => onSubmit(selectList)}
        >
          추가
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddCheckinModal;
