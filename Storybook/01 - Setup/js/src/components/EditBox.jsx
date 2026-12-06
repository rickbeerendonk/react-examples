/*! European Union Public License version 1.2 !*/
/*! Copyright © 2017 Rick Beerendonk          !*/

export function EditBox({ onChange, value }) {
  // The label gives the input an accessible name
  return (
    <label>
      Name: <input onChange={e => onChange(e.target.value)} value={value} />
    </label>
  );
}

export default EditBox;
