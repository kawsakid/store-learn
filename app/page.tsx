import Image from "next/image";
import Input from "./components/Input";
import Button from "./components/Button";
import Label from "./components/Label";

export default function Home() {
  return (
    <main className="flex justify-center flex-col items-center h-screen">
      <div className="flex justify-center flex-col items-center p-24 gap-4  min-h-1/2 mx-auto bg-amber-100 ">
        <div className="">
          <h1 className="font-bold text-4xl mb-6">Store Learn Zustand</h1>
          <label htmlFor="taskInput">タスクを入力してください。</label>
          <div className="flex gap-2 items-center my-2">
            <Input />
            <Button />
          </div>
          <Label />
        </div>
      </div>
    </main>
  );
}
