
import './App.css'
import Builder from './components/builder/Builder'
import Review from './components/review/Review'

function App() {

  return (
    <div className="min-h-screen ">
      <div className="mx-auto flex max-w-7xl gap-8 p-8 ">
        <Builder />
        <Review />
      </div>
    </div>
  )
}

export default App
