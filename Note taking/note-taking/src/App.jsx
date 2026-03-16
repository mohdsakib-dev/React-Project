import React, { useState } from "react";

const App = () => {
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')
    const [task, setTask] = useState([])

    const submitNote = (e) => {
        e.preventDefault();

        const copyTask = [...task] 

        copyTask.push({title, desc})

        setTask(copyTask)
        console.log(task)

        setTitle('')
        setDesc('')
    };
    const deleteNote = (index) => {
        console.log(index)
        const copyNote = [...task];

        copyNote.splice(index, 1);

        setTask(copyNote);
    };
    return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,var(--tw-gradient-stops))] from-blue-50 via-gray-100 to-purple-50 p-6 md:p-12">
      
      {/* Header Section */}
      <header className="mb-12 text-center">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-red from-blue-600 to-purple-600 mb-2">
          NoteFlow
        </h1>
        <p className="text-blue-500 font-medium">Note Taking.</p>
      </header>
      {/* Form Section */}
      <div className="bg-yellow-200 p-8 rounded-3xl shadow-xl w-full max-w-xl mx-auto border border-white/50 mb-16">
        <form onSubmit={submitNote} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Note Title"
            className="text-lg font-semibold bg-yellow-300 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-400 transition-all"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Write your thoughts..."
            className="bg-yellow-300 border-none p-4 rounded-xl h-32 focus:ring-2 focus:ring-blue-400 transition-all resize-none"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-red from-blue-600 to-blue-500 text-black font-bold py-4 rounded-xl shadow-lg shadow-white-300 hover:shadow-yellow-600 hover:scale-[1.02] active:scale-95 transition-all"
          >
            Add Note
          </button>
        </form>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {task.length > 0 ? (
          task.map((e, index) => (
            <div
              key={index}
              className="group bg-yellow-300 backdrop-blur-sm p-6 rounded-2xl border border-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-3">{e.title}</h2>
                <p className="text-gray-600 line-clamp-4">{e.desc}</p>
              </div>
              <button
                onClick={() => deleteNote(index)}
                className="mt-6 w-fit text-sm font-bold text-red-500 hover:text-red-700 transition-colors bg-white rounded-xl"
              >
                — Remove Note
              </button>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-blue-400 italic">No notes found. Create one above!</p>
        )}
      </div>
    </div>
  );
}
export default App