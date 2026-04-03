import React, { useEffect, useState } from "react";
import { get, post, put, remove } from "../../helpers/api";
import { useNavigate } from "react-router-dom";
import "../../styles/assets/scss/_job-manage.scss";

const JobManagePage = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [tags, setTags] = useState([]);
  const [cities, setCities] = useState([]);

  const [form, setForm] = useState({
    id: null,
    name: "",
    tags: [],
    city: [],
    salary: "",
    description: "",
    status: true,
  });

  const companyId = Number(localStorage.getItem("companyId")) || 1;

  useEffect(() => {
    fetchJobs();
    fetchTags();
    fetchCities();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await get("jobs");

      const myJobs = res
        .filter((j) => j.idCompany === companyId)
        .map((job) => ({
          ...job,
          tags: Array.isArray(job.tags) ? job.tags : [],
          city: Array.isArray(job.city) ? job.city : [],
        }));

      setJobs(myJobs);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTags = async () => {
    const res = await get("tags");
    setTags(res); // [{key, value}]
  };

  const fetchCities = async () => {
    const res = await get("city");
    setCities(res); // [{key, value}]
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleTagSelect = (value) => {
    const exists = form.tags.includes(value);
    setForm({
      ...form,
      tags: exists ? form.tags.filter((t) => t !== value) : [...form.tags, value],
    });
  };

  const handleCitySelect = (value) => {
    const exists = form.city.includes(value);
    setForm({
      ...form,
      city: exists ? form.city.filter((c) => c !== value) : [...form.city, value],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const now = new Date().toISOString();

    const jobData = {
      ...form,
      idCompany: companyId,
      createAt: form.id ? form.createAt : now,
      updateAt: now,
    };

    try {
      if (form.id) {
        await put(`jobs/${form.id}`, jobData);
      } else {
        await post("jobs", jobData);
      }

      fetchJobs();

      setForm({
        id: null,
        name: "",
        tags: [],
        city: [],
        salary: "",
        description: "",
        status: true,
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (job) => {
    setForm({
      ...job,
      tags: job.tags || [],
      city: job.city || [],
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa job này?")) {
      await remove(`jobs/${id}`);
      fetchJobs();
    }
  };

  const toggleStatus = async (job) => {
    await put(`jobs/${job.id}`, {
      ...job,
      status: !job.status,
      updateAt: new Date().toISOString(),
    });
    fetchJobs();
  };

  return (
    <div className="job-manage">
      <h1>Quản lý Job</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="job-manage__form">

        <div>
          <label>Tên job:</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Tags */}
        <div>
          <label>Tags:</label>
          <div className="job-manage__tags">
            {tags.map((tag) => (
              <label key={tag.key}>
                <input
                  type="checkbox"
                  checked={form.tags.includes(tag.value)}
                  onChange={() => handleTagSelect(tag.value)}
                />
                {tag.value}
              </label>
            ))}
          </div>
        </div>

        {/* City */}
        <div>
          <label>Thành phố:</label>
          <div className="job-manage__tags">
            {cities.map((c) => (
              <label key={c.key}>
                <input
                  type="checkbox"
                  checked={form.city.includes(c.value)}
                  onChange={() => handleCitySelect(c.value)}
                />
                {c.value}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label>Lương:</label>
          <input
            name="salary"
            value={form.salary}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Mô tả:</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Trạng thái:</label>
          <input
            type="checkbox"
            checked={form.status}
            onChange={() => setForm({ ...form, status: !form.status })}
          />
          Bật
        </div>

        <button type="submit">{form.id ? "Cập nhật" : "Tạo mới"}</button>

      </form>

      {/* TABLE */}
      <table className="job-manage__table">
        <thead>
          <tr>
            <th>Tên job</th>
            <th>Tags</th>
            <th>Thành phố</th>
            <th>Lương</th>
            <th>Ngày đăng</th>
            <th>Ngày cập nhật</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr key={job.id}>
              <td>{job.name}</td>
              <td>{job.tags.join(", ")}</td>
              <td>{job.city.join(", ")}</td>

              <td>{job.salary}</td>

              <td>{new Date(job.createAt).toLocaleString()}</td>
              <td>{new Date(job.updateAt).toLocaleString()}</td>

              <td>
                <button
                  onClick={() => toggleStatus(job)}
                  className={job.status ? "active" : "inactive"}
                >
                  {job.status ? "Bật" : "Tắt"}
                </button>
              </td>

              <td>
                <button onClick={() => navigate(`/admin/job/${job.id}`)}>Xem</button>
                <button onClick={() => handleEdit(job)}>Sửa</button>
                <button onClick={() => handleDelete(job.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default JobManagePage;
