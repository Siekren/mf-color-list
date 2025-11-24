import React, { MouseEventHandler } from 'react'
import Swal from 'sweetalert2'

interface CListProp {
    colorsList: string[]
}

function ColorList({colorsList}: CListProp) {

    const handleCopyColor = (color: string) =>{
        navigator.clipboard.writeText(color)
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: `Color: ${color.toUpperCase()} copied`,
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true
        })
    }
  return (
    <div className='list-group text-center'>
        { colorsList.length > 0 ?
        colorsList.map((color, index) => <button 
            type='button' 
            className='list-group-item list-group-item-action text-white' 
            style={{background: color, fontWeight: "bolder" }} 
            key={index}
            aria-current="true"
            title='copiar'
            onClick={() => handleCopyColor(color)}
            >
                {color}
            </button> 
        ):(
            <div className='alert alert-danger' role='alert'>
                <b>Agregue un color a la lista con el boton guardar.</b>
            </div>
            
        )
        }
    </div>
  )
}

export default ColorList