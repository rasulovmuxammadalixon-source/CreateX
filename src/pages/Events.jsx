import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../sections/Footer";
import { FiGrid, FiList } from "react-icons/fi";

const MONTHS = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
};

const eventsData = [
  {
    id: 1, // ДОБАВЛЕНО: id для маршрутизации
    day: "05",
    month: "August",
    time: "11:00 – 14:00",
    title: "Formation of the organizational structure of the company in the face of uncertainty.",
    type: "Online master-class",
  },
  {
    id: 2,
    day: "24",
    month: "July",
    time: "11:00 – 12:30",
    title: "Building a customer service department. Best Practices.",
    type: "Online lecture",
  },
  {
    id: 3,
    day: "16",
    month: "July",
    time: "10:00 – 13:00",
    title: "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
    type: "Online workshop",
  },
  {
    id: 4,
    day: "10",
    month: "July",
    time: "9:00-14:00",
    title: "Find and evaluate: search and assessment tools for candidates.",
    type: "Online workshop",
  },
  {
    id: 5,
    day: "27",
    month: "July",
    time: "15:00-19:00",
    title: "Connection to Microsoft Excel and Google Sheets, Data Visualization in Power BI.",
    type: "Online master-class",
  },
  {
    id: 6,
    day: "15",
    month: "July",
    time: "10:00-12:00",
    title: "Marketing or growth hacking: main differences and what business needs.",
    type: "Online lecture",
  },
  {
    id: 7,
    day: "02",
    month: "July",
    time: "11:00-13:00",
    title: "How to brief a client and present your design to approve it from the first show.",
    type: "Online lecture",
  },
  {
    id: 8,
    day: "29",
    month: "May",
    time: "11:00-12:00",
    title: "Who is a project manager and do I want to be PM?",
    type: "Online lecture",
  },
  {
    id: 9,
    day: "18",
    month: "May",
    time: "10:00-12:00",
    title: "The company's business page as an additional tool to support the announcement of vacancies.",
    type: "Online lecture",
  },
];

function parseDateKey(ev) {
  const monthNum = MONTHS[(ev.month || "").toLowerCase()] || 0;
  const dayNum = parseInt(ev.day, 10) || 0;
  return monthNum * 100 + dayNum;
}

export { eventsData }; // ЭКСПОРТИРУЕМ данные для использования в Event.jsx

export default function Events() {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(6);
  const [page, setPage] = useState(1);
  const [view, setView] = useState("list");

  const normalizeType = (type) =>
    (type || "")
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/online|onine/g, "");

  const filteredSorted = useMemo(() => {
    let arr = eventsData.slice();

    if (category !== "all") {
      arr = arr.filter((ev) =>
        normalizeType(ev.type).includes(category.replace("-", ""))
      );
    }

    if (search.trim() !== "") {
      const q = search.trim().toLowerCase();
      arr = arr.filter(
        (ev) =>
          ev.title.toLowerCase().includes(q) ||
          ev.type.toLowerCase().includes(q)
      );
    }

    arr.sort((a, b) => {
      if (sort === "newest") return parseDateKey(b) - parseDateKey(a);
      return parseDateKey(a) - parseDateKey(b);
    });

    return arr;
  }, [category, sort, search]);

  const total = filteredSorted.length;
  const totalPages = Math.max(1, Math.ceil(total / show));
  const currentPage = Math.min(Math.max(1, page), totalPages);

  const paged = filteredSorted.slice(
    (currentPage - 1) * show,
    currentPage * show
  );

  const goToPage = (p) => setPage(Math.min(Math.max(1, p), totalPages));

  return (
    <>
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* HEADER */}
          <div className="text-center mb-8">
            <p className="uppercase text-sm font-bold text-gray-500 mb-1">
              Our events
            </p>
            <h3 className="text-3xl font-bold">
              Lectures, workshops & master-classes
            </h3>
          </div>

          {/* FILTERS */}
          <div className="bg-white shadow-md rounded-xl p-6 mb-8 border border-gray-100">
            <div className="flex container justify-between">
              {/* CATEGORY */}
              <div className="flex flex-col gap-1 w-48">
                <label className="text-sm font-semibold text-gray-600">
                  Event category
                </label>

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setPage(1);
                  }}
                  className="p-3 rounded-xl border border-gray-300"
                >
                  <option value="all">All themes</option>
                  <option value="lecture">Lecture</option>
                  <option value="master-class">Master-class</option>
                  <option value="workshop">Workshop</option>
                </select>
              </div>

              {/* SORT */}
              <div className="flex flex-col gap-1 w-48">
                <label className="text-sm font-semibold text-gray-600">
                  Sort by
                </label>

                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                  className="p-3 rounded-xl border border-gray-300"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>

              {/* SHOW COUNT */}
              <div className="flex flex-col gap-1 w-48">
                <label className="text-sm font-semibold text-gray-600">
                  Show events
                </label>

                <select
                  value={show}
                  onChange={(e) => {
                    setShow(parseInt(e.target.value));
                    setPage(1);
                  }}
                  className="p-3 rounded-xl border border-gray-300"
                >
                  <option value={6}>6 events</option>
                  <option value={12}>12 events</option>
                  <option value={24}>24 events</option>
                </select>
              </div>

              {/* SEARCH */}
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-600">
                  Search
                </label>

                <input
                  type="text"
                  placeholder="Search…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="p-3 rounded-xl border border-gray-300"
                />
              </div>

              {/* VIEW SWITCH */}
              <div className="flex items-center mt-5 gap-3">
                <button
                  onClick={() => setView("list")}
                  className={`p-2 rounded-lg border transition ${
                    view === "list"
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <FiList size={20} />
                </button>

                <button
                  onClick={() => setView("grid")}
                  className={`p-2 rounded-lg border transition ${
                    view === "grid"
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <FiGrid size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* EVENTS LIST / GRID */}
          {view === "list" ? (
            <div className="space-y-6">
              {paged.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-lg shadow-sm p-6 flex flex-col md:flex-row justify-between items-center hover:shadow-xl transition"
                >
                  <div className="flex items-start gap-4 w-full md:w-auto">
                    <div className="text-red-500 text-4xl font-bold leading-none">
                      {event.day}
                    </div>
                    <div>
                      <p className="font-semibold">{event.month}</p>
                      <p className="text-gray-500 text-sm">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex-1 mt-4 md:mt-0 md:mx-6">
                    <h4 className="font-bold text-lg">{event.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">{event.type}</p>
                  </div>

                  <button className="border border-red-500 text-red-500 px-4 py-2 rounded-md hover:bg-red-500 hover:text-white transition mt-4 md:mt-0">
                    <Link to={`/event/${event.id}`}>View more</Link> {/* ИСПРАВЛЕНО: /event/:id */}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paged.map((event) => (
                <div
                  key={event.id}
                  className="bg-white shadow-md rounded-xl p-6 hover:shadow-xl transition flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-red-500 text-4xl font-bold">
                      {event.day}
                    </div>

                    <div>
                      <p className="font-semibold">{event.month}</p>
                      <p className="text-gray-500 text-sm">{event.time}</p>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-lg">{event.title}</h4>
                    <p className="text-sm text-gray-500 mt-2">{event.type}</p>
                  </div>

                  <button className="border border-red-500 text-red-500 w-full rounded-md py-2 mt-4 hover:bg-red-500 hover:text-white transition">
                    <Link to={`/event/${event.id}`}>View more</Link> {/* ИСПРАВЛЕНО: /event/:id */}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-3 items-center">
              <button
                onClick={() => goToPage(page - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-md border border-gray-200 text-gray-700 disabled:opacity-50"
              >
                Prev
              </button>

              <div className="flex gap-2 items-center">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const p = idx + 1;
                  return (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      className={`px-3 py-1 rounded-md ${
                        p === currentPage
                          ? "bg-red-500 text-white"
                          : "bg-white border border-gray-200 text-gray-700"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => goToPage(page + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-md border border-gray-200 text-gray-700 disabled:opacity-50"
              >
                Next
              </button>
            </div>

            <div className="text-sm text-gray-500">
              Showing {Math.min(page * show, total)} of {total}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}