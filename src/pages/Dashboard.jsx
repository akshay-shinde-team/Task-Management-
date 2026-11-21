
import {
  ListTodo,
  CheckCircle2,
  Clock3,
  AlertCircle
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import {
  isBefore,
  parseISO,
  startOfDay
} from "date-fns";

import { projects, tasks } from "../data/mockData";

import StatCard from "../components/dashboard/Statcard";
import ProjectProgress from "../components/dashboard/ProjectProgress";
import RecentTask from "../components/dashboard/RecentTask";


function Dashboard() {

  // Calculate total tasks
  const totalTasks = tasks.length;

  // Calculate completed tasks
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  // Calculate in-progress tasks
  const inProgressTasks = tasks.filter(
    (task) => task.status === "in progress"
  ).length;

  // Calculate overdue tasks
  const today = startOfDay(new Date());

  const overdueTasks = tasks.filter((task) => {

    if (!task.dueDate) return false;

    return (
      task.status !== "completed" &&
      isBefore(parseISO(task.dueDate), today)
    );

  }).length;


  // Prepare chart data
  const statusData = [
    {
      name: "Not Started",
      count: tasks.filter(
        (task) => task.status === "not started"
      ).length
    },
    {
      name: "In Progress",
      count: inProgressTasks
    },
    {
      name: "Completed",
      count: completedTasks
    }
  ];


  return (

    <div className="dashboard">

      {/* Dashboard Heading */}

      <div className="dashboard-heading">

        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your TaskFlow workspace</p>
        </div>

      </div>


      {/* Statistics Cards */}

      <div className="stats-grid">

        <StatCard
          title="Total Tasks"
          value={totalTasks}
          icon={ListTodo}
          color="#6366f1"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          icon={CheckCircle2}
          color="#10b981"
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          icon={Clock3}
          color="#f59e0b"
        />

        <StatCard
          title="Overdue"
          value={overdueTasks}
          icon={AlertCircle}
          color="#ef4444"
        />

      </div>


      {/* Dashboard Charts */}

      <div className="dashboard-grid">

        {/* Task Overview Chart */}

        <div className="chart-card">

          <h3>Task Overview</h3>

          <ResponsiveContainer width="100%" height={280}>

            <BarChart data={statusData}>

              <XAxis dataKey="name" />

              <YAxis allowDecimals={false} />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>


        {/* Project Progress */}

        <ProjectProgress
          tasks={tasks}
          projects={projects}
        />

      </div>


      {/* Recent Tasks */}

      <RecentTask
        tasks={tasks}
        projects={projects}
      />

    </div>

  );

}

export default Dashboard;
