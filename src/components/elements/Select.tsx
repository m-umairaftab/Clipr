"use client";
import { changeLang } from "@/store/actions";
import { RootState } from "@/store/store";
import { SUPPORTED_LANGUAGES } from "@/utils/constant";
import { MenuItem, Select } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

function SelectComponent() {
  const lang = useSelector((state: RootState) => state.language.lang);
  const dispatch = useDispatch();
  return (
    <Select
      value={lang}
      onChange={(e) => dispatch(changeLang(e.target.value))}
      variant="outlined"
      sx={{
        width: 90,
        height: 40,
        ml: 2,
        fontSize: "var(--fontSize-12)",
        color: "var(--colors-text)",

        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "var(--colors-border)",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "var(--colors-border)",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "var(--colors-slate12) !important",
        },

        "& .MuiSvgIcon-root": {
          color: "var(--colors-text)",
        },
      }}
      MenuProps={{
        PaperProps: {
          sx: {
            "& .MuiMenuItem-root": {
              fontSize: "var(--fontSize-12)",
            },
          },
        },
      }}
    >
      {SUPPORTED_LANGUAGES.map((language) => (
        <MenuItem key={language.identifier} value={language.identifier}>
          {language.name}
        </MenuItem>
      ))}
    </Select>
  );
}

export default SelectComponent;
