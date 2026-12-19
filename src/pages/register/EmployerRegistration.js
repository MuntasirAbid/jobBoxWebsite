import React from "react";
import ProfileForm, { Field, Group } from "./ProfileForm";

const sizes = ["1 - 10", "11 - 50", "51 - 200", "201 - 1,000", "1,000+"];

const categories = [
  "Automotive", "Business Support & Supplies", "Computers & Electronics", "Construction & Contractors",
  "Design Agency", "Education", "Entertainment", "Food & Dining", "Health & Medicine", "Home & Garden",
  "IT Firm", "Legal & Financial", "Manufacturing, Wholesale, Distribution", "Merchants (Retail)",
  "Miscellaneous", "Personal Care & Services", "Real Estate", "Travel & Transportation",
];

const EmployerRegistration = () => (
  <ProfileForm role='employer' title='Set up your company'>
    {(register) => (
      <Group title='Company'>
        <Field id='companyName' label='Company name' {...register("companyName")} required />
        <Field id='employeeRange' label='Number of employees'>
          <select className='field' id='employeeRange' {...register("employeeRange")}>
            {sizes.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </Field>
        <Field id='companyCategory' label='Company category'>
          <select className='field' id='companyCategory' {...register("companyCategory")}>
            <option value=''>Select a category</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
        </Field>
        <Field id='roleInCompany' label='Your role in the company' placeholder='e.g. Head of Talent' {...register("roleInCompany")} />
      </Group>
    )}
  </ProfileForm>
);

export default EmployerRegistration;
