"use client";
import { useState } from "react";

const Page = () => {
  const [Todo, setTodo] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  const add = () => {
    if (inputValue === "") return;
    setTodo([...Todo, { task: inputValue, id: Date.now() }]);
    setInputValue("");
  };

  const remove = (id) => {
    setTodo(Todo.filter((item) => item.id !== id));
  };

  return (
    <div className="h-fit w-fit p-[50px] border rounded-2xl ml-[50px] mt-[50px] bg-[#83B3F2]">
      <div>
        <input
          placeholder="Write task here . . ."
          className="px-3 py-2 rounded-md border bg-white"
          name="MyInput"
          value={inputValue}
          onChange={handleChange}
        />
        <button
          className="back-btn bg-[#4CAF50] text-white px-3 py-2 rounded-md hover:bg-[#45a049] cursor-pointer transition-colors"
          onClick={add}
        >
          Add Task
        </button>
      </div>
      <div>
        {Todo.map((todo) => (
          <div key={todo.id} className="flex flex-col mt-2">
            <div className=" w-fit rounded-md border-2 flex gap-8 h-[40px] items-center bg-[#D58FE3]">
              <div className="ml-[10px]">{todo.task}</div>
              <button
                className=" w-fit h-[25px] rounded-md border-2 bg-[#FF0000] border-[#FF0000] hover:cursor-pointer hover:bg-[#FF474C] mr-[10px]"
                onClick={() => remove(todo.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Page;
