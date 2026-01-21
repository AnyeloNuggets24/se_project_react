import { useForm } from "../../hooks/useform";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

const AddItemModal = ({ isOpen, onAddItem, onCloseModal }) => {
  const defaultValues = {
    name: "",
    imageUrl: "",
    weatherType: "",
  };

  const { values, handleChange } = useForm(defaultValues);

  function handleSubmit(evt) {
    evt.preventDefault();
    onAddItem(values);
  }

  return (
    <ModalWithForm
      buttonText="Add garment"
      title="New garment"
      onClose={onCloseModal}
      isOpen={isOpen}
      onSubmit={handleSubmit}
    >
      <label htmlFor="name" className="modal__label">
        Name{" "}
        <input
          type="text"
          className="modal__input"
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          placeholder="Name"
          autoComplete="off" // to prvent autofill warning in console
          required
        />
      </label>

      <label htmlFor="imageUrl" className="modal__label">
        Image{" "}
        <input
          type="url"
          className="modal__input"
          id="imageUrl"
          name="imageUrl"
          value={values.imageUrl}
          onChange={handleChange}
          placeholder="Image URL"
          autoComplete="off" // to prvent autofill warning in console
          required
        />
      </label>

      <fieldset className="modal__fieldset">
        <legend className="modal__legend">Select the weather type:</legend>
        <div>
          <input
            className="modal__radio-buttons"
            type="radio"
            id="hot"
            name="weatherType"
            value="hot"
            checked={values.weatherType === "hot"}
            onChange={handleChange}
            autoComplete="off" // to prvent autofill warning in console
          />
          <label className="modal__label_radio" htmlFor="hot">
            Hot
          </label>
        </div>

        <div>
          <input
            className="modal__radio-buttons"
            type="radio"
            id="warm"
            name="weatherType"
            value="warm"
            checked={values.weatherType === "warm"}
            onChange={handleChange}
            autoComplete="off" // to prvent autofill warning in console
          />
          <label className="modal__label_radio" htmlFor="warm">
            Warm
          </label>
        </div>

        <div>
          <input
            className="modal__radio-buttons"
            type="radio"
            id="cold"
            name="weatherType"
            value="cold"
            checked={values.weatherType === "cold"}
            onChange={handleChange}
            autoComplete="off" // to prvent autofill warning in console
          />
          <label className="modal__label_radio" htmlFor="cold">
            Cold
          </label>
        </div>
      </fieldset>
    </ModalWithForm>
  );
};

export default AddItemModal;
