import React from 'react'

const page = () => {
  return (
    <div>import Image from "next/image";

export default function Page() {
   (
    <div className="min-h-screen flex bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white p-6 hidden md:flex flex-col">
        <h1 className="text-3xl font-bold mb-10">My Dashboard</h1>

        <nav className="flex-1 space-y-3">
          <div className="px-4 py-2 rounded-lg bg-indigo-600 cursor-pointer">
            📊 Overview
          </div>
          <div className="px-4 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer">
            👤 Users
          </div>
          <div className="px-4 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer">
            💰 Revenue
          </div>
          <div className="px-4 py-2 rounded-lg hover:bg-indigo-600 cursor-pointer">
            ⚙️ Settings
          </div>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Overview</h2>

          {/* Profile Image */}
          <div className="flex items-center gap-3">
            <img
              src="/faheem akhtar.jpg"
              alt="Profile"
              width={80}
              height={80}
              className="rounded-full border"
            />
            <span className="font-semibold text-gray-700">
              Faheem Akhtar
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Users</p>
            <h3 className="text-3xl font-bold text-indigo-600">1,245</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Revenue</p>
            <h3 className="text-3xl font-bold text-green-600">$18,430</h3>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-gray-500">Orders</p>
            <h3 className="text-3xl font-bold text-pink-600">312</h3>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Users</h3>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="py-2">Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-3">Ali Khan</td>
                <td>ali@email.com</td>
                <td className="text-green-600 font-semibold">Active</td>
              </tr>
              <tr>
                <td className="py-3">Sara Ahmed</td>
                <td>sara@email.com</td>
                <td className="text-yellow-600 font-semibold">Pending</td>
              </tr>
              <tr>
                <td className="py-3">John Doe</td>
                <td>john@email.com</td>
                <td className="text-red-600 font-semibold">Blocked</td>
              </tr>
            </tbody>
          </table>
        </div>

      </main>
    </div>
  )
}
</div>
  )
}

export default page