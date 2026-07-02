
import React, { useEffect, useRef, useState } from 'react'
const TodoList = () => {
    const [match, setMatch] = useState(null)

    let name = useRef()
    let email = useRef()



    const [data, setData] = useState({
        name: "",
        email: ""
    })

    const [store, setStore] = useState([])

    function inputhandler(e) {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    function handler(e) {
        e.preventDefault()


        setStore([
            ...store,
            data
        ])
        setData({
            name: "",
            email: ""
        })
        console.log(data);

        console.log(name.current.value);
        console.log(email.current.value);
    }

    // delete function 

    function remove(id) {
        console.log(id);

        let newdata = store.filter((item, index) => index != id)

        setStore(newdata)
    }




    // update

    function update(id ,itemid) {
setMatch(itemid)
        console.log(id);
        data.name = id.name
        data.email = id.email
        // setMatch(true)
        console.log(name.current.value);
        console.log(email.current.value);


    }




    function updataData(id) {
        // setMatch(false)
        let upn = name.current.value
        let upe = email.current.value

        id.name = upn
        id.email = upe


        console.log(data);
        data.name = ""
        data.email = ""
        setMatch(null)
    }
    useEffect(() => {
        console.log(store);
    }, [store])
    return (
        <div>
            <form onSubmit={handler}>
                <input type="text" name="name" id="name" placeholder='enter your name' onChange={(e) => { inputhandler(e) }} ref={name} value={data.name} />
                <input type="email" name="email" id="email" placeholder='enter your email' onChange={(e) => { inputhandler(e) }} ref={email} value={data.email} />
                {
                    match!=null ? <button style={{ background: "blue", color: "white" }} disabled={true}>submit</button> :
                        <button style={{ background: "blue", color: "white" }}>submit</button>
                }
            </form>




            <br />
            <div>

                {
                    store.map((item, id) =>
                        <div key={id} style={{ border: "1px solid", display: "flex", alignItems: "center", justifyContent: "space-between", width: "500px", height: "40px" }}>
                            <h4>{`${id}    ${item.name}`}</h4>
                            <div>
                                <button style={{ background: "red", color: "white" }} onClick={() => remove(id)}>Delete</button>



                                {
                                    match==id ? <button style={{ background: "yellow", color: "black" }} onClick={() => {updataData(item) }}  >update</button> :
                                        <button style={{ background: "green", color: "white" }} onClick={() => {update(item,id)}}>Edit</button>

                                }


                            </div>

                        </div>

                    )
                }
            </div>



        </div>
    )
}

export default TodoList
