import React, {useState, useRef} from 'react';
import SignInput from './SignInput';
import SecurityButton from './SecurityButton';

function SignForm({form, step, onSubmit, onChangeText}) {
  const [security, setSecurity] = useState(true);
  const confirmPasswordRef = useRef();

  return (
    <>
      {step === 0 ? (
        <SignInput
          placeholder="이메일"
          value={form.email}
          onChangeText={onChangeText('email')}
          autoCapitalize="none"
          autoCorrect={false}
          autoCompleteType="email"
          keyboardType="email-address"
          returnKeyType="done"
          onSubmitEditing={onSubmit}
        />
      ) : (
        <>
          <SignInput
            placeholder="비밀번호"
            value={form.password}
            onChangeText={onChangeText('password')}
            secureTextEntry={security}
            returnKeyType={step === 2 ? 'next' : 'done'}
            onSubmitEditing={() => {
              if (step === 2) {
                confirmPasswordRef.current.focus();
              } else {
                onSubmit();
              }
            }}
          />
          <SecurityButton
            security={security}
            onPress={() => setSecurity(!security)}
          />
          {step === 2 && (
            <SignInput
              placeholder="비밀번호 확인"
              value={form.confirmPassword}
              onChangeText={onChangeText('confirmPassword')}
              secureTextEntry={security}
              ref={confirmPasswordRef}
              returnKeyType="done"
              onSubmitEditing={onSubmit}
            />
          )}
        </>
      )}
    </>
  );
}

export default SignForm;
