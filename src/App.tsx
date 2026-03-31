import styles from './App.module.css'
import { Button } from './components/button/button'

function App() {
  return (
    <div>
      <h1 className={styles.heading}>hello world!</h1>
      <Button />
    </div>
  )
}

export default App
