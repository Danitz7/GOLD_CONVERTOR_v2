"use client";
import ShowBox from "@/components/showbox";
import { Input } from "./ui/input";
import { useState } from "react";
import Gram_Fee from "./Gram_Fee";
import Radios from "./radios";
import { Button } from "./ui/button";
import { useGoldPrice } from "@/hooks/usegoldhook";
import {
  derham_tooman,
  gold_18,
  gold_21,
  gold_22,
  gold_24,
} from "@/data/GoldPrice/GoldPrice";
export default function TheApp() {
  const [finalprice, setfinalprice] = useState<string>("0");
  const [gramvalue, setgramvalue] = useState<string>("");
  const [feevalue, setfeevalue] = useState<string>("");
  const [toomanvalue, settoomanvalue] = useState<string>("");
  const [karatvalue, setkaratvalue] = useState<"21k" | "22k" | "24k" | "18k">(
    "24k",
  );

  const { data, isLoading } = useGoldPrice();
  const maintext = Math.ceil(data ?? 0);
  function checkinputs() {
    if (gramvalue && feevalue === "") {
      alert("one of the inputs its empty please fill it");
    }
  }

  function onclickgoldhandler() {
    if (data) {
      checkinputs();
      let derhamGold;
      if (toomanvalue === "") {
        if (karatvalue === "18k") {
          derhamGold = gold_18(Number(gramvalue), Number(feevalue), data);
          setfinalprice(derhamGold.toString());
        }
        //
        else if (karatvalue === "21k") {
          derhamGold = gold_21(Number(gramvalue), Number(feevalue), data);
          setfinalprice(derhamGold.toString());
        }
        //
        else if (karatvalue === "22k") {
          derhamGold = gold_22(Number(gramvalue), Number(feevalue), data);
          setfinalprice(derhamGold.toString());
        }
        //
        else if (karatvalue === "24k") {
          derhamGold = gold_24(Number(gramvalue), Number(feevalue), data);
          setfinalprice(derhamGold.toString());
        }
      } else {
        if (derhamGold) {
          let toomanGold = derham_tooman(derhamGold, Number(toomanvalue));
        }
      }
    }
  }
  return (
    <>
      <div className="container w-full h-[90dvh] p-2 flex flex-col justify-between overflow-hidden">
        {/* showbox  */}

        <div className="showboxes px-1.5 py-6 h-[28dvh] w-full gap-3 flex flex-row border-black">
          <ShowBox
            body="ounce price"
            maintext={maintext?.toString() ?? "isloading"}
            header="live gold "
          ></ShowBox>

          <ShowBox
            header="Calculated"
            body="final price"
            maintext={finalprice}
          ></ShowBox>
        </div>
        {/* showbox */}
        {/* inputs */}
        <div className="input_container gap-3.5 flex flex-row items-center h-[18dvh] rounded-xl px-1.5 py-4">
          <Gram_Fee
            gramvalue={gramvalue}
            setgramvalue={setgramvalue}
            setfeevalue={setfeevalue}
            feevalue={feevalue}
          />
        </div>
        {/* inputs */}

        {/* radio button */}
        <div className="radiocons h-[14dvh] py-6 flex items-center flex-row ">
          <Radios
            karatvalue={karatvalue}
            setkaratvalue={setkaratvalue}
          ></Radios>
        </div>
        {/* radio button */}
        {/* input  */}
        <div className="inputcon h-[14dvh] w-full flex py-6 items-center">
          <Input
            type="text"
            inputMode="decimal"
            onInput={(e) => {
              let val = e.currentTarget.value.replace(/[^0-9.]/g, "");
              if ((val.match(/\./g) || []).length > 1) {
                val = val.replace(/\.(?=.*\.)/g, "");
              }
              e.currentTarget.value = val;
            }}
            value={toomanvalue}
            onChange={(e) => settoomanvalue(e.target.value)}
            className=" w-full h-5/6 font-heading placeholder:text-xl border-bright-gold border-2 shadow-lg shadow-dark-gold/50 text-dark-gold text-3xl text-center"
            placeholder="Enter Tooman Price (optional) "
          />
        </div>
        {/* input  */}
        {/*button submit */}
        <div className="buttoncon w-full flex h-[10dvh] mt-2 mb-4 items-center">
          <Button
            onClick={onclickgoldhandler}
            className="w-full h-full bg-bright-gold hover:bg-bright-gold/80 text-black font-bold text-3xl tracking-wider shadow-lg shadow-dark-gold/50 border-2 border-dark-gold transition-all active:scale-[0.98]"
          >
            CALCULATE
          </Button>
        </div>
        {/* button submit */}
      </div>
    </>
  );
}
