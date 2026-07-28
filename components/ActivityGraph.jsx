"use client"

import { TrendingUp } from 'lucide-react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  ResponsiveContainer
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

// Register required Chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip
)

export default function ActivityGraph({ posts = [] }) {
  const totalPosts = posts.length

  // Calculate activity for the last 7 days (Mon to Sun)
  const activityData = (() => {
    const days = [0, 0, 0, 0, 0, 0, 0]
    const today = new Date()

    posts.forEach(post => {
      const postDate = new Date(post.createdAt)
      const diffTime = today - postDate
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

      if (diffDays >= 0 && diffDays < 7) {
        const dayIndex = 6 - diffDays
        days[dayIndex] += 1
      }
    })

    return days
  })()

  // Chart.js data configuration
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Posts',
        data: activityData,
        backgroundColor: '#7e22ce', // Tailwind purple-700
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  }

  // Chart.js options for a clean mini-graph design
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context) => ` ${context.raw} posts`
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#a8a29e', // Tailwind stone-400
          font: {
            size: 10
          }
        }
      },
      y: {
        display: false,
        beginAtZero: true
      }
    }
  }

  return (
    <div className="bg-white px-5 py-24 rounded-xl flex flex-col gap-3 shadow-xs">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <TrendingUp size={18} className="text-purple-600" />
          <span className="font-bold text-sm text-stone-800">Activity Graph</span>
        </div>
        <span className="text-xs font-semibold bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full">
          {totalPosts} Posts
        </span>
      </div>

      <p className="text-xs text-stone-400">Your recent posting activity</p>

      {/* Chart Container */}
      <div className="h-28 w-full pt-2">
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}