//import { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function SignupForm() {

    const { register, handleSubmit, formState: { errors } } = useForm();

    function onSubmit() {
    }

    return (
        <div style={{ maxWidth: 400, margin: "2rem auto", border: "1px solid", borderRadius: "10px", marginTop: "100px" }}>
            <h2>Sign Up Form</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div style={{ marginBottom: "1rem" }}>
                    <label>
                        Email
                        <input
                            type='email'
                            placeholder='your@email.com'
                            {...register("email", { required: "wrong email format" })}
                        >
                        </input>
                    </label>
                    {errors.email && <p style={{ color: "crimson" }}>(
                        {errors.email.message}
                        )</p>}
                </div>
                <div style={{ marginBottom: "1rem" }}>
                    <label>
                        Password
                        <input
                            type='password'
                            placeholder='**********'
                            {...register("password", {
                                required: "password is required",
                                minLength:
                                {
                                    value: 4,
                                    message: "password must be at least 4 characters"
                                },
                                maxLength: {
                                    value: 12,
                                    message: "Password must be at least 4 chars"

                                }
                            })}
                        />
                    </label>

                    {errors.password && <p style={{ color: "crimson" }}>(
                        {errors.password.message}
                        )</p>}
                </div>
                <button type='submit' className='button'>Submit form</button>
            </form>
        </div>
    );
}
