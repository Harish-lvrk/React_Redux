function ErrorMessage({ foodItems }) {
    return (
        <>
            {foodItems.length === 0 && <h3>I am healthy</h3>}
        </>
    );
}

export default ErrorMessage;