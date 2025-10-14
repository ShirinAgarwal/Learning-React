import React, { useState } from "react";

const LoginPopup= ({onClose}) => {
    const [mode, setMode]= useState("login");
    const [form, setForm]= useState({
        username:"",
        password:"",
        email:"",
    });

    const [loading,setLoading]= useState(false);
    const [apiError, setApiError]= useState("");
    const [successMessage, setSuccessMessage]= useState("");


    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();  //prevents the browser from refreshing the whole page when form is submitted
        setApiError("");
        setSuccessMessage("");
        setLoading(true);    //changes submit button text to "processing.."

        try {
            let res;

            if (mode==="login") {
                res= await fetch ("https://dummyjson.com/auth/login", {
                    method: "POST",
                    headers: {
                        "Content-Type":"application/json",
                        "Accept": "application/json"
                    },
                    body:JSON.stringify({
                        username: form.username.trim(),
                        password: form.password.trim()
                    })
                });
            } else {
                res= await fetch ("https://dummyjson.com/users/add", {
                    method:"POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                    username: form.username,
                    email: form.email,
                    password: form.password,
                    firstName: "User",
                }),
            });
        }

        const data= await res.json();
        console.log("res.ok", res.ok);
        console.log("data:", data);

        if (!res.ok) {
            throw new Error(data.messsage || "Kuch to galat hua");
        }

        console.log ("Login Success:", data);
        setSuccessMessage(
        mode === "login"
          ? `Welcome back, ${data.username}!`
          : "Registration successful!"
        );


        setTimeout(() => {
            onClose();
        }, 1500);
        } catch (error) {
            console.error("❌ API Error:", error);
            setApiError(error.messsage || "Failed to connect. Try again");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/5 flex justify-center items-center z-50">
            <div className="bg-white rounded-xl shadow-lg w-80 sm:w-96 p-6 relative transition-transform transform scale-100">
                <button 
                    onClick={onClose}
                    className="absolute top-3 right-4 text-gray-500 hover:text-black"
                >
                   ✕     
                </button>

                <h2 className="text-xl font-semibold mb-4 text-center">
                    {mode==="login" ? "Login" : "Register"}
                </h2>

                <form onSubmit={handleSubmit}>
                    {mode==="register" && (
                        <input
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="border p-2 w-full mb-3 rounded"
                        />
                    )}

                    <input 
                        name="username"
                        placeholder="Username"
                        value={form.username}
                        onChange={handleChange}
                        className="border p-2 w-full mb-3 rounded"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="border p-2 w-full mb-4 rounded"
                    />

                    {apiError && <p className="text-red-500 text-sm mb-2">{apiError}</p>}
                    {successMessage && (
                    <p className="text-green-600 text-sm mb-2">{successMessage}</p>
                    )}

                    <button 
                        type="submit"
                        disabled={loading}

                        className={`w-full py-2 rounded-lg transition-all ${
                            loading 
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-purple-300 hover:bg-purple-400 text-black"
                            }`}
                    >
                    {loading 
                        ? "Preprocessing..."
                        : mode==="login"
                        ? "Login"
                        : "Register"
                    }
                    </button>
                </form>


                <p className="text-center mt-4 text-sm ">
                    {mode==="login" ? (
                        <>
                            Don't have an account?{" "}
                            <button 
                                type="button"
                                onClick={() => setMode("register")}
                                className="text-purple-500 underline"
                            >
                                Register
                            </button>
                        </>
                    ):(
                        <>
                            Already have an account?{" "}
                            <button
                                type="button"
                                onClick={() => setMode("login")}
                                className="text-purple-500 underline"
                            >
                                Login
                            </button>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
};

export default LoginPopup;