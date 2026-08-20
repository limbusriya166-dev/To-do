
import {useState} from "react";
import Tasklist from "../components/tasklist";
type props ={};
export interface task {
  title: string;
  isCompletes : boolean;
}
export default function TaskPage({}: props) {
const [tasks, setTasks]=useState<task[]>([]);

  return<Tasklist tasklist={tasks}/>;

}