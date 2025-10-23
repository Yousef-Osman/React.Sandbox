import OrderForm from "../components/OrderForm"

const CreateOrder = () => {

    const handleSuccess = () => {
        console.log('success');
    }

    return (
        <div className="min-h-[calc(100vh-65px)]">
            <OrderForm mode="create" onSuccess={handleSuccess} />
        </div>
    )
}

export default CreateOrder