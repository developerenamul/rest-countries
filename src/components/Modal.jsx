const Modal = ({ modalId, details }) => {
  if (!details) {
    return;
  }
  const { name, flags, population, region, capital } = details;

  return (
    <div className="">
      {/* Open the modal using document.getElementById('ID').showModal() method */}

      <dialog id={modalId} className="modal modal-bottom modal-middle">
        <div className="modal-box max-w-sm">
          <div className="card bg-base-100 shadow-sm">
            <figure className="lg:px-10 lg:pt-10">
              <img
                src={flags.flags.png}
                alt={flags.flags.alt}
                className="rounded-xl w-full"
              />
            </figure>
            <div className="card-body items-center justify-center">
              <h2 className="card-title text-xl text-amber-500">
                {name.common ? name.common : "N/A"}
              </h2>
              <p className="font-bold text-amber-300">
                Population : {population.population}
              </p>
              <p className="font-bold text-amber-300">
                Capital : {capital.capital[0]}
              </p>
              <p className="font-bold text-amber-300">
                Region : {region.region}
              </p>
            </div>
          </div>
          <div className="modal-action">
            <form method="dialog">
              {/* if there is a button in form, it will close the modal */}
              <button className="btn">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default Modal;
