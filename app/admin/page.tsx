/* eslint-disable */
"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AdminCertification from "@/components/adminComponents/AdminCertification";

export default function Admin() {
  const [allSkills, setAllSkills] = useState([]);
  const [skillForm, setSkillForm] = useState(false);
  // id of the skill being edited, null when the form is adding a new one
  const [editingSkillId, setEditingSkillId] = useState<number | null>(null);
  const [skillFormData, setskillFormData] = useState({
    skillName: "",
    skillOrder: "",
    skillImg: "",
  });

  async function fetchSkills() {
    const res = await fetch("/api/skill");
    const data = await res.json();
    setAllSkills(data.data);
  }

  // below useEffect is for first render
  useEffect(() => {
    fetchSkills();
  }, []);

  //this function is for debouncing so that unnessary api calls be avoided
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchSkills();
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [skillFormData]);

  const handleSkillChange = (e: any) => {
    if (e.target.name === "skillImg") {
      setskillFormData({
        ...skillFormData,
        skillImg: e.target.files[0],
      });
    } else {
      setskillFormData({
        ...skillFormData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const { data: session, status } = useSession();
  const router = useRouter();

  const handleSignout = async () => {
    await signOut({ redirect: false });
    router.push("/");
  };

  //functions
  const handleSkill = async () => {
    const form = new FormData();
    form.append("title", skillFormData.skillName);
    form.append("order", skillFormData.skillOrder);
    form.append("image", skillFormData.skillImg);

    try {
      const res = await fetch(
        editingSkillId ? `/api/skill/${editingSkillId}` : "/api/skill",
        {
          method: editingSkillId ? "PUT" : "POST",
          body: form,
        }
      );

      if (res.status === 200) {
        if (editingSkillId) setSkillForm(false);
        resetSkillForm();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const resetSkillForm = () => {
    setskillFormData({
      skillName: "",
      skillOrder: "",
      skillImg: "",
    });
    setEditingSkillId(null);
  };

  // opens the add form prefilled with the row; image stays empty = keep the current one
  const editSkill = (skill: any) => {
    setskillFormData({
      skillName: skill.title,
      skillOrder: String(skill.order),
      skillImg: "",
    });
    setEditingSkillId(skill.id);
    setSkillForm(true);
    document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
  };

  const deleteSkillFunc = async (id: number) => {
    try {
      const res = await fetch(`/api/skill/${id}`, {
        method: "DELETE",
      });

      if (res.status === 200) {
        setskillFormData({
          skillName: skillFormData.skillName,
          skillOrder: skillFormData.skillOrder,
          skillImg: skillFormData.skillImg,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  if (status === "unauthenticated") {
    router.push("/signin");
    return;
  } else if (status === "loading") {
    return (
      <div className="w-full h-screen flex items-center justify-center text-sm text-gray-500">
        Loading...
      </div>
    );
  }
  return (
    <div className="min-h-screen">
      {/* navbar start */}
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-8">
          <h1 className="text-lg font-bold text-gray-900">Admin Panel</h1>
          <button
            className="btn-outline"
            onClick={() => handleSignout()}
          >
            Sign out
          </button>
        </div>
      </header>
      {/* navbar ends */}

      <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 md:px-8">
        {/* skills section starts */}
        <section className="admin-card">
          <div className="flex items-center justify-between px-4 py-4 md:px-6">
            <div className="flex items-center gap-2">
              <h2
                id="skills"
                className="scroll-mt-20 text-lg font-semibold text-gray-900"
              >
                Skills
              </h2>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                {allSkills.length}
              </span>
            </div>
            <button
              className={skillForm ? "btn-outline" : "btn"}
              onClick={() => {
                if (editingSkillId) resetSkillForm();
                setSkillForm(!skillForm);
              }}
            >
              {skillForm ? "Cancel" : "Add skill"}
            </button>
          </div>

          {/* form for skills starts */}
          {skillForm ? (
            <div className="grid gap-4 border-t border-gray-200 bg-gray-50 px-4 py-5 md:grid-cols-3 md:px-6">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="skillName" className="admin-label">
                  Skill name
                </label>
                <input
                  id="skillName"
                  name="skillName"
                  type="text"
                  className="admin-input"
                  placeholder="e.g. React"
                  onChange={handleSkillChange}
                  value={skillFormData.skillName}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="skillImg" className="admin-label">
                  {editingSkillId ? "Replace image (optional)" : "Image"}
                </label>
                {/* key remounts the input so a file picked for another row doesn't linger */}
                <input
                  key={editingSkillId ?? "new"}
                  id="skillImg"
                  name="skillImg"
                  type="file"
                  className="admin-file"
                  onChange={handleSkillChange}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="skillOrder" className="admin-label">
                  Order
                </label>
                <input
                  id="skillOrder"
                  name="skillOrder"
                  type="number"
                  className="admin-input"
                  placeholder="e.g. 1"
                  onChange={handleSkillChange}
                  value={skillFormData.skillOrder}
                />
              </div>
              <div className="md:col-span-3">
                <button className="btn" onClick={() => handleSkill()}>
                  {editingSkillId ? "Update skill" : "Save skill"}
                </button>
              </div>
            </div>
          ) : (
            <></>
          )}
          {/* form for skills ends */}

          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Order</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {allSkills.map((eachEle) => (
                  <tr key={eachEle.id}>
                    <td className="tabular-nums text-gray-500">{eachEle.id}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        {/* ponytail: plain <img>, not next/image — a row with a bad image URL must not crash the admin */}
                        {eachEle.image ? (
                          <a
                            href={eachEle.image}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <img
                              src={eachEle.image}
                              alt={`${eachEle.title} image`}
                              className="h-9 w-9 rounded-md border border-gray-200 bg-white object-contain p-1"
                            />
                          </a>
                        ) : (
                          <div className="h-9 w-9 rounded-md border border-dashed border-gray-300" />
                        )}
                        <span className="font-medium text-gray-900">
                          {eachEle.title}
                        </span>
                      </div>
                    </td>
                    <td className="tabular-nums">{eachEle.order}</td>
                    <td className="whitespace-nowrap text-right">
                      <button
                        className="rounded-md px-2 py-1 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
                        onClick={() => editSkill(eachEle)}
                      >
                        Edit
                      </button>
                      <button
                        className="rounded-md px-2 py-1 text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                        onClick={() => deleteSkillFunc(eachEle.id)}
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
        {/* skills section ends */}

        {/* certification section starts */}
        <AdminCertification />
        {/* certification section ends */}
      </main>
    </div>
  );
}
