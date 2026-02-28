import { ArrowUpRight } from "lucide-react";

const StatsCards = () => {

  const cards = [
    {
      title: "Total Projects",
      value: 24,
      change: "+8",
      green: true
    },
    {
      title: "Ended Projects",
      value: 10,
      change: "+2"
    },
    {
      title: "Running Projects",
      value: 12,
      change: "+5"
    },
    {
      title: "Pending Project",
      value: 2,
      discuss: true
    }
  ];

  return (

    <div className="grid grid-cols-4 gap-6">

      {cards.map((card, i) => (

        <div
          key={i}
          className={`
          relative p-6 rounded-3xl shadow transition-all duration-300
          hover:-translate-y-1
          ${card.green
            ? "bg-white hover:bg-gradient-to-b hover:from-green-900 hover:to-green-700 hover:text-white"
            : "bg-white hover:bg-gradient-to-b hover:from-green-900 hover:to-green-700 hover:text-white"
          }
          `}
        >

          {/* Arrow Button */}
          <button className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-green-500 text-black  transition">

            <ArrowUpRight size={16} />

          </button>


          {/* Title */}
          <p className="text-lg font-bold opacity-80">

            {card.title}

          </p>


          {/* Value */}
          <h1 className="text-4xl font-bold mt-2">

            {card.value}

          </h1>


          {/* Bottom Text */}
          <div className="flex items-center gap-2 mt-3 text-xs">

            {card.discuss ? (

              <span className="text-black-500">
                On Discuss
              </span>

            ) : (

              <>
                <span className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded">

                  {card.change}

                </span>

                <span className="text-black-500">

                  Increased from last month

                </span>
              </>
            )}

          </div>

        </div>

      ))}

    </div>

  );

};

export default StatsCards;