import React from "react";
import countries from "../../utils/countries";
import ProfileForm, { Field, Group } from "./ProfileForm";

const CandidateRegistration = () => (
  <ProfileForm role='candidate' title='Tell us about you'>
    {(register) => (
      <Group title='Address'>
        <Field id='country' label='Country'>
          <select className='field' id='country' {...register("country")}>
            <option value=''>Select a country</option>
            {countries.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </Field>
        <Field id='address' label='Street address' {...register("address")} />
        <Field id='city' label='City' {...register("city")} />
        <Field id='postcode' label='Postal code' {...register("postcode")} />
      </Group>
    )}
  </ProfileForm>
);

export default CandidateRegistration;
