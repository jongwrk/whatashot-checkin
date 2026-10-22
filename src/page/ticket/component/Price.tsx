import { type ChangeEvent } from "react";
import styled from "styled-components";
import {
  Grid,
  InputLabel,
  Row,
  Text,
} from "../../../common/common.style";
import { COLOR } from "../../../common/theme";
import CButton from "../../../component/CButton";
import { CInput } from "../../../component/CInput";
import type { IPrice } from "../../../model/ticket";

const Delete = styled(CButton.Normal)`
  min-width: 0;
  padding: 0;
`;

function Price({
  data,
  onChange,
  onClick,
}: {
  data: IPrice;
  onChange: (price: string) => void;
  onClick: () => void;
}) {
  function changeInput(e: ChangeEvent<HTMLInputElement>) {
    const newInput = e.target.value;
    onChange(newInput.replaceAll(",", ""));
  }

  return (
    <Row>
      <InputLabel>{data.name}</InputLabel>
      <Grid $column="3fr 1fr">
        <CInput
          name="price"
          value={data.price?.toLocaleString() ?? 0}
          $borderColor={COLOR.LIGHT}
          $textAlign="center"
          required
          onChange={changeInput}
        />
        <Grid $column="1fr 1fr">
          <Text>원</Text>
          <Delete onClick={onClick}>❎</Delete>
        </Grid>
      </Grid>
    </Row>
  );
}

export default Price;
