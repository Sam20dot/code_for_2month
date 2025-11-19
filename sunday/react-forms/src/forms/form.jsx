// here we are going to use the v19 of react and how they have changed 
// this is the simple form 
export default function Search() {
    // here we put the function that takes the form data 
    function search(formData) {
        const query=formData.get("query");
        alert(" the form has been submiited")
    }
    return (<form action={search}>
        <input type="query" placeholder="this is the search in the job"/>
        <input type="submmit"> send the codes </input>
    </form>)
}