// this is the create Post compoents that is responsoble for creating post 
export default function CreatePost() {
    return (<form onSubmit={(e)=>preventDefoult()}>
        <div>
            <label htmlFor="create-title">title:</label>
            <input type="text" name='create-title' id="create-title"/>
        </div>
        <div >
            <label htmlFor="create-author" >Author :</label>
            <input type="text" name="create-author" id="create-author"/>
        </div>
        <div>
            <textarea/>
        </div>
        <input type="submit"/>
    </form>)
}