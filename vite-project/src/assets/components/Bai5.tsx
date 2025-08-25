import React, { useState } from "react";

interface Student {
  id: number;
  code: string;
  name: string;
  dob: string;
  email: string;
  status: "active" | "inactive";
}

const Bai5: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([
    {
      id: 1,
      code: "SV001",
      name: "Nguyễn Văn A",
      dob: "21/12/2023",
      email: "nva@gmail.com",
      status: "active",
    },
    {
      id: 2,
      code: "SV002",
      name: "Nguyễn Thị B",
      dob: "21/11/2022",
      email: "ntb@gmail.com",
      status: "inactive",
    },
  ]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Quản lý sinh viên</h2>

      {/* Thanh công cụ: tìm kiếm + thêm sinh viên */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Tìm kiếm từ khóa theo tên hoặc email"
          style={{ padding: "5px", width: "250px" }}
        />
        <button
          style={{
            backgroundColor: "#1677ff",
            color: "#fff",
            padding: "6px 12px",
            border: "none",
            borderRadius: "4px",
          }}
        >
          Thêm mới sinh viên
        </button>
      </div>

      {/* Bảng danh sách sinh viên */}
      <table
        border={1}
        cellPadding={8}
        style={{ width: "100%", textAlign: "center", borderCollapse: "collapse" }}
      >
        <thead style={{ backgroundColor: "#f5f5f5" }}>
          <tr>
            <th>STT</th>
            <th>Mã sinh viên</th>
            <th>Tên sinh viên</th>
            <th>Ngày sinh</th>
            <th>Email</th>
            <th>Trạng thái</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={student.id}>
              <td>{index + 1}</td>
              <td>{student.code}</td>
              <td>{student.name}</td>
              <td>{student.dob}</td>
              <td>{student.email}</td>
              <td>
                {student.status === "active" ? (
                  <span style={{ color: "green" }}>Đang hoạt động</span>
                ) : (
                  <span style={{ color: "red" }}>Ngừng hoạt động</span>
                )}
              </td>
              <td>
                <button style={{ marginRight: "5px" }}>Chặn</button>
                <button style={{ marginRight: "5px" }}>Sửa</button>
                <button>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Phân trang */}
      <div style={{ marginTop: "15px" }}>
        {[1, 2, 3, 4].map((page) => (
          <button key={page} style={{ margin: "0 5px" }}>
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Bai5;