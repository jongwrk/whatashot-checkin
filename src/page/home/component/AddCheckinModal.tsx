import { useState } from "react";
//
import {
  CGenderName,
  CModalBottom,
  CModalTitle,
  CTextBlock,
  InfoWrapper,
  WrapperMediumWidth,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CEmpty from "../../../component/CEmpty";
import CModal from "../../../component/CModal";
import { CSearch } from "../../../component/CSearch";
import CSelectableCard from "../../../component/CSelectableCard";

function AddCheckinModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (selectList: string[]) => void;
}) {
  const tmpMemberList = [
    { id: "1", gender: "male", name: "홍길동" },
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
      <CModalTitle>출석 회원 추가</CModalTitle>

      <CSearch
        $bgColor={COLOR.WHITE}
        $color={COLOR.GREY}
        placeholder="회원 검색"
      />

      <WrapperMediumWidth>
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
                    <CGenderName $gender={gender}>
                      <span>
                        {gender === "male" ? "남" : "여"}
                      </span>
                      {name}
                    </CGenderName>
                    <CTextBlock>
                      010-1234-1234
                      <br />
                      화, 목
                    </CTextBlock>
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
      </WrapperMediumWidth>

      <CModalBottom>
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
          onClick={() => onSubmit(selectList)}
        >
          추가
        </CButton>
      </CModalBottom>
    </CModal>
  );
}

export default AddCheckinModal;
