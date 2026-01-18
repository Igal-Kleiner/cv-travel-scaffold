import ActionButton from "./components/ActionButton";
import { CountryCard } from "./components/CountryCard";

export default function App() {
  /**
   *
   * IMPLEMENT THE APP LOGIC HERE
   *
   */

  return (
    <div className="h-screen flex flex-col">
      {/* Top Bar */}
      <header className="border-b p-4 bg-white">
        <div className="flex flex-wrap gap-4 items-center">
          {/* Search */}
          <input
            type="text"
            placeholder="Search countries..."
            className="border rounded px-3 py-2 w-64"
          />

          {/* Sort */}
          <select className="border rounded px-3 py-2">
            <option value="added">Sort by Added</option>
            <option value="name-asc">Name A-Z</option>
            <option value="name-desc">Name Z-A</option>
            <option value="priority">Priority</option>
          </select>

          {/* Priority Filter */}
          <select className="border rounded px-3 py-2">
            <option value="all">All priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Bulk Actions */}
          <button className="ml-auto text-sm text-red-600 hover:underline">
            Clear wishlist
          </button>
        </div>
      </header>

      {/* Bottom Content */}
      <main className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-2 divide-x">
          {/* All Countries */}
          <section className="h-full flex flex-col">
            <div className="p-4 border-b font-semibold">All Countries</div>

            <div className="flex-1 overflow-auto p-4 space-y-3">
              {/* Cards go here */}
            </div>

            <div className="p-4 border-t">
              <ActionButton
                className="w-full border rounded py-2 hover:bg-gray-50"
                onClick={() => {}}
              >
                Show more
              </ActionButton>
            </div>
          </section>

          {/* Wishlist */}
          <section className="h-full flex flex-col">
            <div className="p-4 border-b font-semibold">Wishlist</div>

            <div className="flex-1 overflow-auto p-4 space-y-3">
              {/* Cards go here */}
            </div>

            <div className="p-4 border-t">
              <ActionButton
                className="w-full border rounded py-2 hover:bg-gray-50"
                onClick={() => {}}
              >
                Show more
              </ActionButton>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
