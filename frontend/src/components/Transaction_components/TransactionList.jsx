import React, { useState } from 'react'
import expandIcon from '../../Assets/images/expand-icon.svg'
import collapseIcon from '../../Assets/images/collapse-icon.svg'
import editIcon from '../../Assets/images/edit-icon.svg'
import deleteIcon from '../../Assets/images/delete-icon.svg'
import { useDisclosure } from '@mantine/hooks';
import { Modal } from '@mantine/core';

const TransactionList = ({ transactionType, data, addTransaction, updateTransaction, deleteTransaction, customcolors }) => {
    if (data == null) {
        return (<div>Loading...</div>)
    }
    const newData = modifyData(data)
    const [opened, { open, close }] = useDisclosure(false)
    const [editOpened, { open: openEdit, close: closeEdit }] = useDisclosure(false)
    const [openId, setOpenId] = useState(null)
    const [editId, setEditId] = useState(null)
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        amount: 1,
        category: "",
        transactionDate: ""
    })
    const [editFormData, setEditFormData] = useState({
        title: "",
        description: "",
        amount: 1,
        category: "",
        transactionDate: ""
    })
    function handleFormSubmit() {
        const uploadData = {
            ...formData,
            transactionDate: formData.transactionDate == "" ? new Date().toISOString() : new Date(formData.transactionDate).toISOString(),
            type: transactionType,
            amount: formData.amount == "" ? 0 : formData.amount,
            title: formData.title.trim() == "" ? "Not specified" : formData.title,
            category: formData.category.trim() == "" ? "Not specified" : formData.category,
        }
        if (uploadData.amount <= 0 || uploadData.amount == "") {
            return alert("Please specify amount greater than 0")
        }
        addTransaction(uploadData)
        close()
    }
    function handleInputChange(e) {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    function clearInputs() {
        setFormData({
            title: "",
            description: "",
            amount: 1,
            category: "",
            transactionDate: ""
        })
    }
    function handleDelete(id) {
        let confirm = window.confirm("Delete this transaction?")
        if (confirm) {
            deleteTransaction(id)
        }
    }
    function handleEditClick(e, item) {
        e.stopPropagation()
        setEditId(item._id)
        setEditFormData({
            title: item.title == "Not specified" ? "" : item.title,
            description: item.description || "",
            amount: item.amount,
            category: item.category == "Not specified" ? "" : item.category,
            transactionDate: item.transactionDate
                ? new Date(item.transactionDate).toLocaleString("sv-SE", {
                    timeZone: "Asia/Kolkata"
                }).slice(0, 16)
                : ""
        })
        openEdit()
    }
    function handleEditInputChange(e) {
        const { name, value } = e.target
        setEditFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    function handleUpdateSubmit() {
        const uploadData = {
            ...editFormData,
            _id: editId,
            transactionDate: editFormData.transactionDate == ""
                ? new Date().toISOString()
                : new Date(editFormData.transactionDate).toISOString(),
            type: transactionType,
            amount: editFormData.amount == "" ? 0 : editFormData.amount,
            title: editFormData.title.trim() == "" ? "Not specified" : editFormData.title,
            category: editFormData.category.trim() == "" ? "Not specified" : editFormData.category,
        }
        if (uploadData.amount <= 0 || uploadData.amount == "") {
            return alert("Please specify amount greater than 0")
        }
        updateTransaction(uploadData)
        closeEdit()
        setEditId(null)
    }
    return (
        <div className='transactionListContainer'>
            <Modal
                opened={opened}
                onClose={close}
                title="Add New Transaction" centered
                overlayProps={{
                    backgroundOpacity: 0.15,
                    blur: 10,
                }}
            >
                <div className="modalcontainer">
                    <div className='field'>
                        <label>Title</label>
                        <input data-autofocus name='title' type="text" placeholder='Enter title' maxLength={35} value={formData.title} onChange={handleInputChange} />
                    </div>
                    <div className='field'>
                        <label>Description</label>
                        <textarea name='description' type="text" maxLength={90} style={{resize: 'none'}} placeholder='Enter description' max={90} value={formData.description} onChange={handleInputChange} />
                    </div>
                    <div className='field'>
                        <label>Category</label>
                        <input type="text" list='dl1' name="category" maxLength={15} placeholder='e.g. Business' value={formData.category} onChange={handleInputChange} />
                        <datalist id="dl1">
                            {
                                transactionType === "income"
                                ?
                                    <>
                                        <option value="General income">General income</option>
                                        <option value="Business">Business</option>
                                        <option value="Freelance">Freelance</option>
                                    </>
                                :
                                    <>
                                        <option value="Food">Food</option>
                                        <option value="Housing">Housing</option>
                                        <option value="Course">Course</option>
                                        <option value="Travel">Travel</option>
                                        <option value="Entertainment">Entertainment</option>
                                    </>
                            }
                        </datalist>
                    </div>
                    <div className='row'>
                        <div className='field'>
                            <label>Amount</label>
                            <input name='amount' type="number" min={1} onInput={(e)=>{
                                if (e.target.value > 10000000) { e.target.value = e.target.value.slice(0, 8) }
                            }} 
                                required placeholder='₹₹₹' value={formData.amount} onChange={handleInputChange} />
                        </div>
                        <div className='field'>
                            <label>Transaction Date</label>
                            <input name='transactionDate' type="datetime-local" value={formData.transactionDate} onChange={handleInputChange} />
                        </div>
                    </div>
                    <div className='row'>
                        <button style={{ backgroundColor: customcolors.generalColor }} onClick={handleFormSubmit}>Submit</button>
                        <button onClick={clearInputs}>Reset</button>
                    </div>
                </div>
            </Modal>
            <Modal
                opened={editOpened}
                onClose={closeEdit}
                title="Edit Transaction"
                centered
                overlayProps={{
                    backgroundOpacity: 0.15,
                    blur: 10,
                }}
            >
                <div className="modalcontainer">
                    <div className='field'>
                        <label>Title</label>
                        <input data-autofocus name='title' type="text" placeholder='Enter title' maxLength={35} value={editFormData.title} onChange={handleEditInputChange} />
                    </div>
                    <div className='field'>
                        <label>Description</label>
                        <textarea name='description' type="text" maxLength={90} style={{resize: 'none'}} placeholder='Enter description' max={90} value={editFormData.description} onChange={handleEditInputChange} />
                    </div>
                    <div className='field'>
                        <label>Category</label>
                        <input type="text" list='editCategoryList' maxLength={15} name="category" placeholder='e.g. Business' value={editFormData.category} onChange={handleEditInputChange} />
                        <datalist id="editCategoryList">
                            {
                                transactionType === "income"
                                ?
                                    <>
                                        <option value="General income">General income</option>
                                        <option value="Business">Business</option>
                                        <option value="Freelance">Freelance</option>
                                    </>
                                :
                                    <>
                                        <option value="Food">Food</option>
                                        <option value="Housing">Housing</option>
                                        <option value="Course">Course</option>
                                        <option value="Travel">Travel</option>
                                        <option value="Entertainment">Entertainment</option>
                                    </>
                            }
                        </datalist>
                    </div>
                    <div className='row'>
                        <div className='field'>
                            <label>Amount</label>
                            <input name='amount' type="number" min={1} maxLength={10000000} required placeholder='₹₹₹' value={editFormData.amount} onChange={handleEditInputChange} />
                        </div>
                        <div className='field'>
                            <label>Transaction Date</label>
                            <input name='transactionDate' type="datetime-local" value={editFormData.transactionDate} onChange={handleEditInputChange} />
                        </div>
                    </div>
                    <div className='row'>
                        <button style={{ backgroundColor: customcolors.generalColor }} onClick={handleUpdateSubmit}>Update</button>
                        <button onClick={closeEdit}>Cancel</button>
                    </div>
                </div>
            </Modal>
            <div>
                {
                    newData.length !=0 ?
                        <h2>Transaction Details</h2>
                    :
                        <h2>Click on Add transaction button to start tracking your {transactionType}.</h2>
                }
                <button style={{ backgroundColor: customcolors.generalColor }} onClick={open} className='addNewTxnBtn'>Add transaction</button>
            </div>
            <div>
                {
                    newData.map((item, id) => (
                        <div className={`transactionContainer ${openId == id ? "active" : ""}`}
                            key={id}
                            onClick={() => setOpenId(id == openId ? null : id)}
                            style={{ backgroundColor: openId === id ? customcolors.transactionContainerColor : "transparent" }}
                        >
                            <div className='transactionDivs'>
                                <div>
                                    <h4>{item.title}</h4>
                                </div>
                                <div>
                                    <h3 style={{ color: customcolors.generalColor, textShadow: "0px 0px 2px "+customcolors.generalColor }}>      
                                        {transactionType === "income" ? "+" : "-"} ₹{item.amount.toLocaleString("en-US")}
                                    </h3>
                                </div>
                                <div>
                                    <p className='txnDatePara'>{new Date(item.transactionDate).toLocaleDateString("en-IN", {
                                        timeZone: "Asia/Kolkata",
                                        day: "2-digit",
                                        month: "short",
                                        year: "2-digit",
                                    })}</p>
                                </div>
                                <div>
                                    <button style={{ backgroundColor: customcolors.generalColor }}><img src={openId == id ? collapseIcon : expandIcon}></img></button>
                                </div>
                            </div>
                            <div className={`details ${openId == id ? "show" : ""}`} >
                                {
                                    openId == id && (
                                        <>
                                            <hr style={{ border: `1px solid ${customcolors.generalColor}` }} />
                                            <div className='details-inner'>
                                                <div>
                                                    <p>Category : {item.category}</p>
                                                    <p>Description : {item.description == "" ? "---" : item.description}</p>
                                                    <p>Transaction date : {new Date(item.transactionDate).toLocaleDateString("en-IN", {
                                                        timeZone: "Asia/Kolkata",
                                                        day: "2-digit",
                                                        month: "long",
                                                        year: "2-digit",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                                    </p>
                                                </div>
                                                <div>
                                                    <button className='editBtn' onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleEditClick(e, item)
                                                    }}>
                                                        <img src={editIcon} alt="Edit" />
                                                    </button>
                                                    <button className='deleteBtn' onClick={(e) => {
                                                        e.stopPropagation()
                                                        handleDelete(item._id)
                                                    }}>
                                                        <img src={deleteIcon} alt="Delete" />
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )
                                }
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

function modifyData(oldData) {
    return oldData.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate))
}

export default TransactionList
