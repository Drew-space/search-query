import { useState } from "react";
import { universities } from "./data";
function App() {
  const [query, setQuery] = useState("");

  const filtereduni = universities.filter((uni) =>
    `${uni.name} ${uni.state}`
      .toLocaleLowerCase()
      .includes(query.toLocaleLowerCase())
  );

  return (
    <div className=" min-h-screen bg-linear-to-r from-blue-50 to-purple-50 flex flex-col items-center px-6 font-sans">
      <h1 className=" text-4xl font-bold text-gray-800 mb-6 mt-10">
        {" "}
        Search-Filter
      </h1>
      <div className=" w-full max-w-md">
        <input
          type="text"
          placeholder="Search university"
          className=" w-full p-3 border-2 border-gray-200 rounded-lg shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-300 "
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className=" w-full max-w-6xl mt-6">
        {filtereduni.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ">
            {filtereduni.map((uni) => (
              <div
                className="p-4 bg-white rounded-xl  gap-4 flex justify-center items-center shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer  "
                key={uni.id}
              >
                <div className=" text-center py-4 flex flex-col ">
                  <h1 className=" font-semibold">{uni.name} </h1>
                  <h1 className="text-base text-gray-500">{uni.state} </h1>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 text-center text-gray-500 bg-white rounded-lg shadow-md ">
            Sorry search not found
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
