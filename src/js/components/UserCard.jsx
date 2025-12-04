import { useEffect } from 'react'

export default function UserCard ({ nombre, edad, profesion }) {
  useEffect(() => {
    console.log(`Montado: ${nombre}`)
    return () => {
      console.log(`Desmontado: ${nombre}`)
    }
  }, [])

  return (
    <div className='card m-2' style={{ width: '18rem' }}>
      <div className='card-body'>
        <h5 className='card-title'>{nombre}</h5>
        <h6 className='card-subtitle mb-2 text-muted'>Edad: {edad}</h6>
        <p className='card-text'>Profesión: {profesion}</p>
        <input type="text" placeholder='' />
      </div>
    </div>
  )
}
