import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  LineController,    // ← ADD THIS
  BarController,    
  ArcElement,
  DoughnutController,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

// Register ALL chart types globally once
export function setupCharts() {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    LineController,    // ← ADD THIS
    BarController,    
    ArcElement,
    DoughnutController,
    Title,
    Tooltip,
    Legend,
    Filler
  )
}