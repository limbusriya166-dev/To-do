import type { task } from "../tasks/page";

type Props = {
  tasklist: task[];
};

export default function Tasklist({ tasklist }: Props) {
  return (
    <div>
      {tasklist.map((task, index) => {
        return <p key={index}>{task.title}</p>;
      })}
    </div>
  );
}