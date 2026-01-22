import React from "react";

type Props = {
  text?: string;
};

export default function Button({ text }: Props) {
  return (
    <div className="border border-black hover:cursor-pointer bg-blue-500 text-white px-4 py-2 rounded-md">
      {text || "Button"}
    </div>
  );
}
