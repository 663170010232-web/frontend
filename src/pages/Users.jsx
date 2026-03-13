import { useEffect, useState } from "react";
import {
  Trash2,
  Home,
  User,
  AlertCircle,
  GraduationCap,
  Edit2,
  X,
  Save,
} from "lucide-react";
import axios from "axios";
import { API_URL } from "./Subject";
import Header from "../components/header";
import Footer from "../components/footer";

export default function Users() {
  const [students, setStudents] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [editForm, setEditForm] = useState({ fullname: "", major: "", std_class_id: "", year: "" });
  const [load, setLoad] = useState(true);

  const getAll = async () => {
    try {
      const res = await axios.get(`${API_URL}/students`);
      setStudents(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoad(false);
    }
  };

  useEffect(() => {
    getAll();
  }, []);

  if (load) return <p>กำลังโหลด...</p>;

  const handleDeleteClick = (student) => {
    setStudentToDelete(student);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`${API_URL}/students/${studentToDelete.student_id}`);
      setShowDeleteModal(false);
      setStudentToDelete(null);
      getAll();
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("เกิดข้อผิดพลาดในการลบข้อมูล");
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setStudentToDelete(null);
  };

  const handleEditClick = (student) => {
    setStudentToEdit(student);
    setEditForm({
      fullname: student.fullname,
      major: student.major,
      std_class_id: student.std_class_id || "",
      year: student.year || "",
    });
    setShowEditModal(true);
  };

  const confirmEdit = async () => {
    try {
      await axios.put(`${API_URL}/students/${studentToEdit.student_id}`, editForm);
      setShowEditModal(false);
      setStudentToEdit(null);
      getAll();
    } catch (error) {
      console.error("Error editing student:", error);
      alert("เกิดข้อผิดพลาดในการแก้ไขข้อมูล");
    }
  };

  const cancelEdit = () => {
    setShowEditModal(false);
    setStudentToEdit(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 py-8 px-4">
      <Header />
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 flex items-center gap-4">
          <button
            onClick={() => (location.href = "/dashboard")}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-blue-50 text-gray-700 rounded-xl transition-all shadow-md hover:shadow-lg border border-blue-100"
          >
            <Home className="w-5 h-5 text-blue-600" />
            <span className="font-medium">หน้าหลัก</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-sky-500 rounded-xl flex items-center justify-center shadow-lg">
              <User className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">จัดการนักศึกษา</h1>
              <p className="text-sm text-gray-600">ดูและจัดการข้อมูลนักศึกษา</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-blue-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-sky-500 px-6 py-4">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-6 h-6" />
                <span className="font-semibold text-lg">นักศึกษาทั้งหมด: {students.length} คน</span>
              </div>
              <div className="text-sm bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                แสดง {students.length} รายการ
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-blue-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">รหัสนักศึกษา</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ชื่อ-นามสกุล</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">สาขาวิชา</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ชั้นปี</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.length > 0 ? (
                  students.map((student, index) => (
                    <tr key={index} className="hover:bg-blue-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        {student.std_class_id || student?.student_id}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">{student.fullname}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{student.major}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {student.year ? `ปี ${student.year}` : "-"}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEditClick(student)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-all shadow-md"
                          >
                            <Edit2 className="w-4 h-4" />
                            <span className="font-medium">แก้ไข</span>
                          </button>
                          <button
                            onClick={() => handleDeleteClick(student)}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all shadow-md"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span className="font-medium">ลบ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-3 text-gray-500">
                        <AlertCircle className="w-12 h-12 text-gray-400" />
                        <p className="text-lg font-medium">ไม่พบข้อมูลนักศึกษา</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {students.length > 0 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                แสดง <span className="font-semibold text-gray-800">{students.length}</span> จาก{" "}
                <span className="font-semibold text-gray-800">{students.length}</span> รายการ
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">แก้ไขข้อมูลนักศึกษา</h2>
              <button onClick={cancelEdit} className="text-white hover:bg-white/20 p-1 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">รหัสนักศึกษา</label>
                <input
                  type="text"
                  value={editForm.std_class_id}
                  onChange={(e) => setEditForm({ ...editForm, std_class_id: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                <input
                  type="text"
                  value={editForm.fullname}
                  onChange={(e) => setEditForm({ ...editForm, fullname: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">สาขาวิชา</label>
                <input
                  type="text"
                  value={editForm.major}
                  onChange={(e) => setEditForm({ ...editForm, major: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                />
              </div>
              {/* ✅ เพิ่มช่องชั้นปี */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">ชั้นปี</label>
                <select
                  value={editForm.year}
                  onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-amber-500 focus:outline-none"
                >
                  <option value="">-- เลือกชั้นปี --</option>
                  <option value="1">ปี 1</option>
                  <option value="2">ปี 2</option>
                  <option value="3">ปี 3</option>
                  <option value="4">ปี 4</option>
                </select>
              </div>
            </div>
            <div className="px-6 pb-6 flex gap-3">
              <button
                onClick={cancelEdit}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium"
              >
                ยกเลิก
              </button>
              <button
                onClick={confirmEdit}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl font-medium shadow-md"
              >
                <Save className="w-4 h-4" />
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 px-6 py-4">
              <div className="flex items-center gap-3 text-white">
                <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold">ยืนยันการลบ</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-2">คุณต้องการลบนักศึกษาคนนี้ใช่หรือไม่?</p>
              <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
                <p className="text-sm text-gray-600 mb-1">ชื่อ-นามสกุล</p>
                <p className="font-semibold text-gray-800 mb-3">{studentToDelete?.fullname}</p>
                <p className="text-sm text-gray-600 mb-1">รหัสนักศึกษา</p>
                <p className="font-semibold text-gray-800">{studentToDelete?.student_id}</p>
              </div>
              <p className="text-sm text-red-600 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                การดำเนินการนี้ไม่สามารถย้อนกลับได้
              </p>
            </div>
            <div className="px-6 pb-6 flex gap-3">
              <button
                onClick={cancelDelete}
                className="flex-1 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium"
              >
                ยกเลิก
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-xl font-medium shadow-md"
              >
                ยืนยันการลบ
              </button>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}