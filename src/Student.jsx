
function Student(props){
    return(
        <>
            <div><p>name:{props.name} </p></div>
            <p>age:{props.age}</p>
            <p>{props.isStudent ? "True":"False"}</p>
        </>
    );
}
export default Student