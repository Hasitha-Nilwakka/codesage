import './App.css'
import Button from './components/ui/Button'
function App() {

  return (
    <div className='flex flex-col gap-20'>
    
      <div className='bg-dark-bg w-full h-full'>
        <h1 className='text-dark-text'>Dark Mode</h1>
        <Button mode={'dark'} size={'sm'}>Dark Mode</Button>
      </div>

      <div className='bg-light-bg'>
        <h1 >Light Mode</h1>
        <Button mode={'light'} size={'lg'}>Light Mode</Button>
      </div>
      
    </div>
  )
}

export default App
