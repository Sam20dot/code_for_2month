// here we are going to create the button that will be used for the all places here we creaet the prop 
export default function Button3({message,childern}){
    return (<button onClick={()=>{
        alert(message)
    }}>
        {childern}
    </button>)
}

// or here we can use the hundle function creation all so that we can writes in the different ways 
export default function Button45({message,childern}){
    // we have to define the hundle click and then we will do using it like this 
    const hundleClick=()=>{
        alert (message)
    }
    // then in return we will use the hundle function using the as the two ways the fist way is to pass not to call it 
    // becouse when we call it it called at the first time when the function is called and 
    // later on we can use call back and we can use the allow funcion for alternatives 
    return (<button onClick={hundleClick}>
        {childern}
    </button>)
    }
    // here is the onather way this could works 
    const Button79=({message,childern})=>{
        const hundleClick=()=>{
            alert (message)
        }
        return (<button onClick={()=>{
            hundleClick()
        }}>
            {childern}

        </button>)
    }
