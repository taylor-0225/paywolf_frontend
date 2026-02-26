import React, { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export type Ref = {
    focus: () => void;
    clear: () => void;
};

interface Props {
    onChange: (res: string) => void;
    disabled: boolean;
    containerClassName: string;
    inputClassName: string;
}

const AuthCode = forwardRef<Ref, Props>(
    ({
         onChange,
         disabled,
         containerClassName,
         inputClassName,
     }, ref
    ) => {

        const inputsRef = useRef<Array<HTMLInputElement>>([]);

        useImperativeHandle(ref, () => ({
            focus: () => {
                if (inputsRef.current) {
                    inputsRef.current[0].focus();
                }
            },
            clear: () => {
                if (inputsRef.current) {
                    for (let i = 0; i < inputsRef.current.length; i++) {
                        inputsRef.current[i].value = '';
                    }
                    inputsRef.current[0].focus();
                }
                sendResult();
            }
        }));

        useEffect(() => {
            inputsRef.current[0].focus();
        }, []);

        const sendResult = () => {
            const res = inputsRef.current.map((input) => input.value).join('');
            onChange && onChange(res);
        };

        const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const {
                target: {value, nextElementSibling}
            } = e;
            if (value.length > 1) {
                e.target.value = value.charAt(0);
                if (nextElementSibling !== null) {
                    (nextElementSibling as HTMLInputElement).focus();
                }
            } else {
                if (value.match(/[0-9]/)) {
                    if (nextElementSibling !== null) {
                        (nextElementSibling as HTMLInputElement).focus();
                    }
                } else {
                    e.target.value = '';
                }
            }
            sendResult();
        };

        const handleOnKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
            const {key} = e;
            const target = e.target as HTMLInputElement;
            if (key === 'Backspace') {
                if (target.value === '') {
                    if (target.previousElementSibling !== null) {
                        const t = target.previousElementSibling as HTMLInputElement;
                        t.value = '';
                        t.focus();
                        e.preventDefault();
                    }
                } else {
                    target.value = '';
                }
                sendResult();
            }
        };

        const handleOnFocus = (e: React.FocusEvent<HTMLInputElement>) => {
            e.target.select();
        };

        const handleOnPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
            const pastedValue = e.clipboardData.getData('Text');

            let currentInput = 0;

            for (let i = 0; i < pastedValue.length; i++) {
                const pastedCharacter = pastedValue.charAt(i);
                const currentValue = inputsRef.current[currentInput].value;
                if (pastedCharacter.match(/[0-9]/)) {
                    if (!currentValue) {
                        inputsRef.current[currentInput].value = pastedCharacter;
                        if (inputsRef.current[currentInput].nextElementSibling !== null) {
                            (inputsRef.current[currentInput]
                                .nextElementSibling as HTMLInputElement).focus();
                            currentInput++;
                        }
                    }
                }
            }
            sendResult();

            e.preventDefault();
        };

        const inputs: Array<React.ReactNode> = [];
        for (let i = 0; i < 4; i++) {
            inputs.push(
                <input
                    key={i}
                    onChange={handleOnChange}
                    onKeyDown={handleOnKeyDown}
                    onFocus={handleOnFocus}
                    onPaste={handleOnPaste}
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]"
                    min={0}
                    max={9}
                    ref={(el: HTMLInputElement) => {
                        inputsRef.current[i] = el;
                    }}
                    maxLength={1}
                    className={inputClassName}
                    autoComplete={i === 0 ? 'one-time-code' : 'off'}
                    aria-label={`Character ${i + 1}.`}
                    disabled={disabled}
                />
            );
        }

        return <div className={containerClassName}>{inputs}</div>;
    });

export default AuthCode;