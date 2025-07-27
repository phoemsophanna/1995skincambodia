"use client";
import { useTranslation } from "react-i18next";

const LangText = ({text}) => {
    const { t } = useTranslation();
	return t(`${text}`);
};

export default LangText;
