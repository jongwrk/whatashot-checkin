import { useState } from "react";
import styled from "styled-components";
//
import {
  CModalTitle,
  InfoBlock,
  InfoGenderName,
  InfoWrapper,
  ResultWrapper,
} from "../../../common/global.style";
import { COLOR, SPACING } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CEmpty from "../../../component/CEmpty";
import CModal from "../../../component/CModal";
import { CSearch } from "../../../component/CSearch";
import CSelectableCard from "../../../component/CSelectableCard";

const Bottom = styled.div`
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: ${SPACING.M};
  justify-content: right;
`;

function AddCheckinModal({
  onCancel,
  onConfirm,
}: {
  onCancel: () => void;
  onConfirm: (selectList: string[]) => void;
}) {
  const tmpMemberList = [
    { id: "1", gender: "남", name: "홍길동" },
  ];

  const [selectList, setSelectList] = useState<string[]>(
    [],
  );

  function clickCard(select: string) {
    setSelectList((prev) =>
      prev.includes(select)
        ? prev.filter((old) => old !== select)
        : [...prev, select],
    );
  }

  return (
    <CModal>
      <CModalTitle>출석 추가</CModalTitle>

      <CSearch
        $bgColor={COLOR.WHITE}
        $color={COLOR.GREY}
        placeholder="회원 검색"
      />

      <ResultWrapper>
        {tmpMemberList.length > 0 ? (
          <>
            {tmpMemberList.map(
              ({ id, gender, name }, index) => (
                <CSelectableCard
                  key={index}
                  id={id}
                  $selected={selectList.includes(id)}
                  onClick={() => clickCard(id)}
                >
                  <InfoWrapper>
                    <InfoGenderName $gender={gender}>
                      <span>{gender}</span>
                      {name}
                    </InfoGenderName>
                    <InfoBlock>
                      010-1234-1234
                      <br />
                      화, 목
                    </InfoBlock>
                  </InfoWrapper>
                </CSelectableCard>
              ),
            )}
          </>
        ) : (
          <CEmpty>
            🔎출석을 추가할 회원을 검색하세요.
          </CEmpty>
        )}
      </ResultWrapper>

      <Bottom>
        <div></div>
        <CButton
          $bgColor={COLOR.GREY}
          $color={COLOR.WHITE}
          onClick={onCancel}
        >
          취소
        </CButton>
        <CButton
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={() => onConfirm(selectList)}
        >
          추가
        </CButton>
      </Bottom>
    </CModal>
  );
}

export default AddCheckinModal;
