import { useState, useEffect } from "react"

export default function AdminCertification() {

    //hooks
    const [allCertification, setAllCertification] = useState([])
    const [certificationForm, setCertificationForm] = useState(false)
    // id of the certification being edited, null when the form is adding a new one
    const [editingCertificationId, setEditingCertificationId] = useState(null)
    const [certificationFormData, setcertificationFormData] = useState({
        certificationName: "",
        certificationOrder: "",
        certificationImg: "",
        certificationDesc: ""
    });

    // below useEffect is for first render
    useEffect(() => {
        fetchCertification();
    }, []);

    //this function is for debouncing so that unnessary api calls be avoided
    useEffect(() => {
        const timer = setTimeout(() => {
            fetchCertification();
        }, 500);

        return () => {
            clearTimeout(timer);
        };
    }, [certificationFormData]);


    //functions

    async function fetchCertification() {
        const res = await fetch("/api/certification");
        const data = await res.json();
        setAllCertification(data.data);
    }

    //handle change function
    async function handleCertificationChange(e) {
        if (e.target.name === 'certificationImg') {
            setcertificationFormData({
                ...certificationFormData,
                certificationImg: e.target.files[0]
            })
        } else {
            setcertificationFormData({
                ...certificationFormData,
                [e.target.name]: e.target.value
            })
        }
    }

    //submit function
    async function handleCertication() {
        const form = new FormData();
        form.append("title", certificationFormData.certificationName);
        form.append("order", certificationFormData.certificationOrder);
        form.append("image", certificationFormData.certificationImg);
        form.append("description", certificationFormData.certificationDesc);

        try {
            const res = await fetch(
                editingCertificationId ? `/api/certification/${editingCertificationId}` : "/api/certification",
                {
                    method: editingCertificationId ? "PUT" : "POST",
                    body: form,
                }
            );

            if (res.status === 200) {
                if (editingCertificationId) setCertificationForm(false);
                resetCertificationForm();
            }
        } catch (error) {
            console.log(error);
        }
    }

    function resetCertificationForm() {
        setcertificationFormData({
            certificationName: "",
            certificationOrder: "",
            certificationImg: "",
            certificationDesc: "",
        });
        setEditingCertificationId(null);
    }

    // opens the add form prefilled with the row; image stays empty = keep the current one
    function editCertification(certification) {
        setcertificationFormData({
            certificationName: certification.title,
            certificationOrder: String(certification.order),
            certificationImg: "",
            certificationDesc: certification.description,
        });
        setEditingCertificationId(certification.id);
        setCertificationForm(true);
        document.getElementById("certifications")?.scrollIntoView({ behavior: "smooth" });
    }

    // delete certification function
    async function deleteCertificationFunc(id) {
        try {
            const res = await fetch(`/api/certification/${id}`, {
                method: "DELETE",
            });

            if (res.status === 200) {
                setcertificationFormData({
                    certificationName: certificationFormData.certificationName,
                    certificationOrder: certificationFormData.certificationOrder,
                    certificationImg: certificationFormData.certificationImg,
                    certificationDesc: certificationFormData.certificationDesc
                });
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <section className="admin-card">
            <div className="flex items-center justify-between px-4 py-4 md:px-6">
                <div className="flex items-center gap-2">
                    <h2 id="certifications" className="scroll-mt-20 text-lg font-semibold text-gray-900">
                        Certifications
                    </h2>
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                        {allCertification.length}
                    </span>
                </div>
                <button
                    className={certificationForm ? "btn-outline" : "btn"}
                    onClick={() => {
                        if (editingCertificationId) resetCertificationForm();
                        setCertificationForm(!certificationForm);
                    }}
                >
                    {certificationForm ? "Cancel" : "Add certification"}
                </button>
            </div>

            {/* form for certification starts */}
            {certificationForm ? (
                <div className="grid gap-4 border-t border-gray-200 bg-gray-50 px-4 py-5 md:grid-cols-2 md:px-6">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="certificationName" className="admin-label">Certification name</label>
                        <input
                            id="certificationName"
                            name="certificationName"
                            type="text"
                            className="admin-input"
                            placeholder="e.g. AWS Cloud Practitioner"
                            onChange={handleCertificationChange}
                            value={certificationFormData.certificationName}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="certificationDesc" className="admin-label">Description</label>
                        <input
                            id="certificationDesc"
                            name="certificationDesc"
                            type="text"
                            className="admin-input"
                            placeholder="Short description"
                            onChange={handleCertificationChange}
                            value={certificationFormData.certificationDesc}
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="certificationImg" className="admin-label">
                            {editingCertificationId ? "Replace image (optional)" : "Image"}
                        </label>
                        {/* key remounts the input so a file picked for another row doesn't linger */}
                        <input
                            key={editingCertificationId ?? "new"}
                            id="certificationImg"
                            name="certificationImg"
                            type="file"
                            className="admin-file"
                            onChange={handleCertificationChange}
                        />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="certificationOrder" className="admin-label">Order</label>
                        <input
                            id="certificationOrder"
                            name="certificationOrder"
                            type="number"
                            className="admin-input"
                            placeholder="e.g. 1"
                            onChange={handleCertificationChange}
                            value={certificationFormData.certificationOrder}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <button className="btn" onClick={() => handleCertication()}>
                            {editingCertificationId ? "Update certification" : "Save certification"}
                        </button>
                    </div>
                </div>
            ) : (
                <></>
            )}
            {/* form for certification ends */}

            <div className="overflow-x-auto">
                <table className="admin-table min-w-[640px]">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Order</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allCertification.map((eachEle) => (
                            <tr key={eachEle.id}>
                                <td className="tabular-nums text-gray-500">{eachEle.id}</td>
                                <td>
                                    <div className="flex items-center gap-3">
                                        {/* ponytail: plain <img>, not next/image — a row with a bad image URL must not crash the admin */}
                                        {eachEle.image ? (
                                            <a href={eachEle.image} target="_blank" rel="noopener noreferrer" className="shrink-0">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img
                                                    src={eachEle.image}
                                                    alt={`${eachEle.title} image`}
                                                    className="h-9 w-14 rounded-md border border-gray-200 bg-white object-cover"
                                                />
                                            </a>
                                        ) : (
                                            <div className="h-9 w-14 shrink-0 rounded-md border border-dashed border-gray-300" />
                                        )}
                                        <span className="font-medium text-gray-900">{eachEle.title}</span>
                                    </div>
                                </td>
                                <td className="max-w-xs">
                                    <p className="line-clamp-2 text-gray-500" title={eachEle.description}>
                                        {eachEle.description || "-"}
                                    </p>
                                </td>
                                <td className="tabular-nums">{eachEle.order}</td>
                                <td className="whitespace-nowrap text-right">
                                    <button
                                        className="rounded-md px-2 py-1 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
                                        onClick={() => editCertification(eachEle)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="rounded-md px-2 py-1 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                                        onClick={() => deleteCertificationFunc(eachEle.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}