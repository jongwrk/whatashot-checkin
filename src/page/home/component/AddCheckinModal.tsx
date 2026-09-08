import { useRef, useState, type ChangeEvent } from "react";
//
import {
  Content,
  Panel,
  RightPanel,
  Text,
} from "../../../common/common.style";
import { GENDER_TEXT } from "../../../common/constant";
import { COLOR, WIDTH } from "../../../common/theme";
import type { MemberGenderType } from "../../../common/type";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";
import CEmpty from "../../../component/CEmpty";
import CModal from "../../../component/CModal";
import CSearch from "../../../component/CSearch";
import { useLoadingStore } from "../../../store/loading";

function AddCheckinModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (selectList: string[]) => void;
}) {
  const tmpMemberList = [
    {
      id: "1",
      gender: "MALE",
      name: "홍길동",
      phone: "010-1234-1234",
    },
    {
      id: "2",
      gender: "FEMALE",
      name: "홍길순",
      phone: "010-1234-1234",
    },
  ];
  const { testLoading } = useLoadingStore();

  const refInput = useRef<HTMLInputElement>(null);

  const [input, setInput] = useState("");
  const [searchList, setSearchList] = useState<any[]>([]);
  const [selectList, setSelectList] = useState<any[]>([]);

  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    setInput(newInput);
  }

  function tmpHandleSearch(keyword: string) {
    if (!keyword) {
      return;
    }

    const result = tmpMemberList.filter((member) =>
      member.name.includes(keyword),
    );

    setSearchList(result);
  }

  function search() {
    if (input) {
      testLoading();

      if (searchList) {
        setSearchList([]);
      }

      if (selectList) {
        setSelectList([]);
      }

      tmpHandleSearch(input);
      setInput("");
      refInput.current?.blur();
    }
  }

  function clickCard(current: string) {
    setSelectList((prev) =>
      prev.includes(current)
        ? prev.filter((e) => e !== current)
        : [...prev, current],
    );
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
          searchList.map(
            (
              {
                id,
                gender,
                name,
                phone,
              }: {
                id: string;
                gender: MemberGenderType;
                name: string;
                phone: string;
              },
              index,
            ) => (
              <CCard.Select
                column="1fr 1fr"
                key={index}
                isSelected={selectList.includes(id)}
                onClick={() => clickCard(id)}
              >
                <Panel>
                  <Text $align="left">
                    {name}
                    <CBadge>{GENDER_TEXT[gender]}</CBadge>
                  </Text>
                  <Text $align="left">{phone}</Text>
                </Panel>
                <Panel>
                  <Text $align="left">화, 목</Text>
                  <Text $align="left">잔여 4회</Text>
                </Panel>
              </CCard.Select>
            ),
          )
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
