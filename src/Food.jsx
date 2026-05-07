
function Food(){

    const food1 = "Pitaya"
    const food2 = "Banane"



    return(
        <ul>
            <li>Apple</li>
            <li>{food1}</li>
            <li>{food2.toLocaleUpperCase()}</li>
        </ul>
    );
}

export default Food