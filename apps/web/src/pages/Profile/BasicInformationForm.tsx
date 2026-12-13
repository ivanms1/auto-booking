import React, { useEffect } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { notifications } from '@mantine/notifications';
import { useQueryClient } from '@tanstack/react-query';
import styles from './Profile.module.css';
import Input from '@/components/Input';
import Button from '@/components/Button';
import countriesData from '@/assets/json/countries.json';
import { useUpdateUser } from '@/services/users';
import useGetCurrentUser from '@/hooks/useGetCurrentUser';
import { QUERY_KEYS } from '@/services/queryKeys';

const generalSettingsSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  location: z.string().min(1, 'Select a country'),
  address1: z.string().trim().min(1, 'Address is required'),
  address2: z.string(),
  zipCode: z
    .string()
    .trim()
    .min(1, 'Zip code is required')
    .regex(/^\d+$/, 'Zip code must contain digits')
    .transform(Number)
    .refine((value) => Number.isSafeInteger(value) && value > 0, {
      message: 'Enter a valid zip code',
    }),
});

type BasicInformationFormInput = z.input<typeof generalSettingsSchema>;

export type UpdateSchemaType = z.output<typeof generalSettingsSchema>;

<<<<<<< HEAD
export type UpdateSchemaType = z.output<typeof generalSettingsSchema>;
type UpdateSchemaInput = z.input<typeof generalSettingsSchema>;

=======
>>>>>>> origin/main
const sortedCountries = countriesData.sort((a, b) =>
  a.name.common.localeCompare(b.name.common)
);

function BasicInformationForm() {
  const { user } = useGetCurrentUser();

  const {
    reset,
    register,
    handleSubmit,
    formState: { errors },
<<<<<<< HEAD
  } = useForm<UpdateSchemaInput, unknown, UpdateSchemaType>({
=======
  } = useForm<BasicInformationFormInput, unknown, UpdateSchemaType>({
>>>>>>> origin/main
    resolver: zodResolver(generalSettingsSchema),
    defaultValues: {
      name: '',
      location: '',
      address1: '',
      address2: '',
      zipCode: '',
    },
  });

  useEffect(() => {
    if (!user) return;

    reset({
      name: user.name,
      location: user.location ?? '',
      address1: user.address1 ?? '',
      address2: user.address2 ?? '',
      zipCode: user.zipCode === null ? '' : String(user.zipCode),
    });
  }, [user, reset]);

  const userMutationUpdate = useUpdateUser();
  const queryClient = useQueryClient();

  const onSubmit: SubmitHandler<UpdateSchemaType> = (data) => {
    userMutationUpdate.mutate(
      { data },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.AUTHUSER],
          });
          void queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.USERS],
          });

          notifications.show({
            title: 'Success',
            message: 'Successful update',
            color: 'green',
          });
        },
        onError: (error) => {
          const errorMessage = error.response?.data.message
            ? error.response.data.message
            : 'Unnown Error';
          notifications.show({
            title: 'Error',
            message: errorMessage ? errorMessage : 'Error',
            color: 'red',
          });
        },
      }
    );
  };
  return (
    <form
      className={styles.form}
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
    >
      <p className={styles.formTitle}>Basic Information</p>
      <p className={styles.subtitle}>
        Update some personal information. Your adress will never be publicly
        available
      </p>
      <div className={styles.line2} />
      <div className={styles.input1}>
        <label className={styles.formP} htmlFor='name'>
          Name
        </label>
        <Input
          className={styles.inputForm2}
          id='name'
          placeholder='Name'
          type='string'
          {...register('name')}
        />
      </div>
      {errors.name?.message ? (
        <p className={styles.errorAlert}>{errors.name.message}</p>
      ) : null}
      <div className={styles.inputForm3}>
        <p className={styles.pradio}>Location</p>
        <div className={styles.inputs}>
          <select
            className={styles.inputForm4}
            id='location'
            {...register('location')}
          >
            <option value=''>Select Country</option>
            {sortedCountries.map((country) => (
              <option key={country.name.official} value={country.name.common}>
                {country.name.common}
              </option>
            ))}
          </select>
        </div>
      </div>
      {errors.location?.message ? (
        <p className={styles.errorAlert}>{errors.location.message}</p>
      ) : null}

      <div className={styles.input1}>
        <label className={styles.formP} htmlFor='description'>
          Address 1
        </label>
        <Input
          className={styles.inputForm}
          id='address1'
          placeholder='Address 1'
          type='text'
          {...register('address1')}
        />
      </div>
      {errors.address1?.message ? (
        <p className={styles.errorAlert}>{errors.address1.message}</p>
      ) : null}
      <div className={styles.input1}>
        <label className={styles.formP} htmlFor='description'>
          Address 2 (optional)
        </label>
        <Input
          className={styles.inputForm}
          id='address2'
          placeholder='Address 2'
          type='text'
          {...register('address2')}
        />
      </div>
      {errors.address2?.message ? (
        <p className={styles.errorAlert}>{errors.address2.message}</p>
      ) : null}
      <div className={styles.input1}>
        <label className={styles.formP} htmlFor='description'>
          Zip Code
        </label>
        <Input
          className={styles.inputForm}
          id='zip'
          placeholder='Zip Number'
          type='number'
          {...register('zipCode')}
        />
      </div>
      {errors.zipCode?.message ? (
        <p className={styles.errorAlert}>{errors.zipCode.message}</p>
      ) : null}
      <Button className={styles.submitButton} size='lg' type='submit'>
        Save Changes
      </Button>
    </form>
  );
}

export default BasicInformationForm;
