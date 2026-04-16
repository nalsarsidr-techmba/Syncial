const days = [
  ["Mon", "Open"],
  ["Tue", "Open"],
  ["Wed", "1 slot"],
  ["Thu", "Booked"],
  ["Fri", "Open"],
  ["Sat", "On hold"],
];

const AvailabilityCalendar = () => {
  return (
    <section className="border border-border bg-card p-6">
      <div className="mb-5 flex items-end justify-between gap-4 border-b border-border pb-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Live availability</p>
          <h3 className="mt-2 font-display text-3xl text-foreground">Book discovery slots</h3>
        </div>
        <p className="text-sm text-muted-foreground">Updated in real time</p>
      </div>
      <div className="grid grid-cols-2 gap-px bg-border md:grid-cols-6">
        {days.map(([day, status]) => (
          <div key={day} className="bg-background p-4 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{day}</p>
            <p className="mt-3 font-display text-xl text-foreground">{status}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AvailabilityCalendar;
