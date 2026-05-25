const listElem = [
  {
    title: "Consultation & Vehicle Inspection",
    text: "We discuss your performance goals and inspect your vehicle to ensure it's ready for tuning.",
  },
  {
    title: "Baseline Dyno Run",
    text: "We establish your vehicle's current power output and identify areas for improvement.",
  },
  {
    title: "ECU Calibration",
    text: "Custom mapping is written to optimize fuel, ignition, and boost if applicable for maximum safe power.",
  },
  {
    title: "Dyno Testing & Refinement",
    text: "Multiple dyno pulls ensure optimal performance across the entire RPM range with real-time adjustments.",
  },
  {
    title: "Road Testing & Final Delivery",
    text: "We test drive your vehicle to ensure smooth operation and deliver comprehensive dyno sheets and data logs.",
  },
];

function TuningProcess() {
  return (
    <section className="tuning-process">
      <h3>Our Tuning Process</h3>

      <ol className="tune-process-list">
        {listElem.map((elem, index) => {
          return (
            <li key={index}>
              <div className="step-number">{index + 1}</div>

              <div className="step-content">
                <h4>{elem.title}</h4>
                <p>{elem.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default TuningProcess;