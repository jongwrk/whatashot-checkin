import { useState } from "react";
//
import {
  GCInput,
  GCInputHead,
  GCModalBottom,
  GCModalTitle,
  GHWrapper,
  GWrapperMediumWidth,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CModal from "../../../component/CModal";
import CRadio from "../../../component/CRadio";

function AddManagerModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: () => void;
}) {
  const [gender, setGender] = useState("male");

  function changeGender() {
    if (gender === "male") {
      setGender("female");
    } else {
      setGender("male");
    }
  }

  return (
    <CModal>
      <GCModalTitle>신규 직원 등록</GCModalTitle>

      <GWrapperMediumWidth>
        <GHWrapper>
          <GCInputHead>이름</GCInputHead>
          <GCInput
            name="name"
            placeholder="직원의 이름을 입력하세요."
            $borderColor={COLOR.LIGHT}
            required
          ></GCInput>
        </GHWrapper>
        <GHWrapper>
          <GCInputHead>연락처</GCInputHead>
          <GCInput
            placeholder="직원의 연락처를 입력하세요."
            $borderColor={COLOR.LIGHT}
            required
          ></GCInput>
        </GHWrapper>
        <GHWrapper>
          <GCInputHead>성별</GCInputHead>
          <CRadio
            name="gender"
            value={gender}
            onChange={changeGender}
            option={[
              { label: "남", value: "male" },
              { label: "여", value: "female" },
            ]}
          ></CRadio>
        </GHWrapper>
        <GHWrapper>
          <GCInputHead>아이디</GCInputHead>
          <GCInput
            type="email"
            placeholder="직원이 사용할 아이디를 입력하세요."
            required
            $borderColor={COLOR.LIGHT}
          ></GCInput>
        </GHWrapper>
      </GWrapperMediumWidth>

      <GCModalBottom>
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
          onClick={onSubmit}
        >
          등록
        </CButton>
      </GCModalBottom>
    </CModal>
  );
}

export default AddManagerModal;
