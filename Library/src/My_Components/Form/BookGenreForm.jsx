import React from "react";
const BookGenreForm = ({handleSubmit, value, setValue}) => {
    return (
        <>
        <form onSubmit={handleSubmit}>
            <div className="className">
                <input type="text" className="form-control" placeholder="enter new category" value={value} onChange={(e) => setValue(e.target.value)} />
                <button type="submit" className="btn btn-primary">Submit</button>
            </div>
        </form>
        </>
    )
}

export default BookGenreForm;