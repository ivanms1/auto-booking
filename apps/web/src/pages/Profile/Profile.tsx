import React from 'react';
import { notifications } from '@mantine/notifications';
import { useQueryClient } from '@tanstack/react-query';
import styles from './Profile.module.css';
import ImageForm from './ImageForm';
import BasicInformationForm from './BasicInformationForm';
import ChangePassword from './ChangePassword';
import ChangeEmail from './ChangeEmail';
import { QUERY_KEYS } from '@/services/queryKeys';
import { useUploadImage } from '@/services/users';
import { authQueryKey } from '@/services/login/request';

function Profile() {
  const userMutationUpload = useUploadImage();
  const queryClient = useQueryClient();

  function onUploadImage(file: File) {
    userMutationUpload.mutate(
      { file },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USERS] });
          void queryClient.invalidateQueries({
            queryKey: authQueryKey.detail().queryKey,
          });
          notifications.show({
            title: 'Success',
            message: 'Successful Upload Image',
            color: 'green',
          });
        },
        onError: () => {
          notifications.show({
            title: 'Error',
            message: 'Fail Uploading Image',
            color: 'red',
          });
        },
      }
    );
  }

  return (
    <div className={styles.main}>
      <h1 className={styles.title}>Account</h1>
      <div className={styles.line} />
      <div className={styles.mainBox}>
        <ImageForm onUploadImage={onUploadImage} />
        <BasicInformationForm />
      </div>
      <ChangeEmail />
      <ChangePassword />
    </div>
  );
}

export default Profile;
