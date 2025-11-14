import CustomerList from './components/CustomerList'
import './App.css'

const App = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Customer Directory</h1>
        <p>Scroll down to load more customers</p>
      </header>
      <main className="app-main">
        <CustomerList />
      </main>
    </div>
  )
}

export default App

