import { Input } from "./ui/input";
interface props {
  gramvalue: string;
  setgramvalue: (s: string) => void;
  feevalue: string;
  setfeevalue: (s: string) => void;
}
export default function Gram_Fee({
  gramvalue,
  setgramvalue,
  setfeevalue,
  feevalue,
}: props) {
  return (
    <>
      <Input
        id="gramvalue"
        inputMode="decimal"
        onChange={(e) => {
          let val = e.target.value.replace(/[^0-9.]/g, "");
          if ((val.match(/\./g) || []).length > 1) {
            val = val.replace(/\.(?=.*\.)/g, "");
          }
          setgramvalue(val);
        }}
        value={gramvalue}
        className=" w-1/2 h-2/3 font-heading placeholder:text-2xl border-bright-gold border-2 shadow-lg shadow-dark-gold/50 text-dark-gold text-3xl"
        placeholder="Enter Gram"
      />
      <Input
        id="feevalue"
        inputMode="decimal"
        onChange={(e) => {
          let val = e.target.value.replace(/[^0-9.]/g, "");
          if ((val.match(/\./g) || []).length > 1) {
            val = val.replace(/\.(?=.*\.)/g, "");
          }
          setfeevalue(val);
        }}
        value={feevalue}
        className=" w-1/2 h-2/3 font-heading placeholder:text-2xl border-bright-gold border-2 shadow-lg shadow-dark-gold/50 text-3xl text-dark-gold"
        placeholder="Enter Fee"
      />
    </>
  );
}
