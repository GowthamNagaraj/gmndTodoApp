"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LuPlus } from "react-icons/lu";
import { FiCheck } from "react-icons/fi";
import { CgTrash } from "react-icons/cg";
import { useState, useEffect } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import { useSelector, useDispatch } from "react-redux";
import { addTasks, updateTask, closeTask } from "@/store/slice/taskslice";

export default function Home() {
  const [task, setTask] = useState("");
  const data = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (task.trim() !== "") {
      dispatch(addTasks(task));
      setTask("");
    } else {
      alert("Fill in the field.");
    }
  }

  return (
    <div className="min-w-screen min-h-screen bg-black text-white font-bold flex flex-col items-center justify-center">
      <div
        className="p-6 w-96 h-[500px] overflow-y-auto overflow-x-hidden rounded-2xl space-y-6 shadow-2xl shadow-blue-500"
        data-aos="fade-up"
      >
        <h1
          className="text-center text-3xl shadow-2xl shadow-blue-400"
          data-aos="fade-left"
        >
          Task Add
        </h1>
        <div
          className="flex items-center justify-center gap-6"
          data-aos="fade-right"
        >
          <Input
            type="text"
            placeholder="Enter your tasks"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            data-aos="fade-left"
          />
          <Button
            size="icon"
            variant="outline"
            className="bg-green-400 cursor-pointer hover:bg-green-600 active:bg-green-800 text-white"
            onClick={handleSubmit}
            data-aos="fade-right"
          >
            <LuPlus />
          </Button>
        </div>
        <hr />
        {data.map((list) => (
          <div
            className="flex items-center justify-between"
            key={list.id}
            data-aos="fade-up"
          >
            <p className={list.isClose ? "line-through" : ""}>{list.task}</p>
            <div className="space-x-2">
              <Button
                size="icon"
                variant="outline"
                className="bg-lime-400 cursor-pointer hover:bg-lime-600 active:bg-lime-800 text-white"
                onClick={() => dispatch(updateTask(list.id))}
                disabled={list.isClose}
              >
                <FiCheck />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="bg-red-400 cursor-pointer hover:bg-red-600 active:bg-red-800 text-white"
                onClick={() => dispatch(closeTask(list.id))}
              >
                <CgTrash />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
