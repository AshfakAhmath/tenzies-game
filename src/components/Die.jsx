function Die(props){

    return <button onClick={() => props.hold(props.id)} style={{backgroundColor: props.isHeld ? "#59E391": "#FFFFFF"}}>{props.value}</button>
}

export default Die