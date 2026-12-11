import { useTranslations } from "next-intl";
import Carousel from "@/shared/components/composite/Carousel";

const TrendingNowSection = () => {
  const t = useTranslations("TrendingNow");

  return <Carousel title={t("title")}>{null}</Carousel>;
};

export default TrendingNowSection;
