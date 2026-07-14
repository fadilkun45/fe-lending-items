import loadingStore from "../../store/LoadingStore"

const Loading = () => {
    const isLoading = loadingStore((state) => state.isLoading)

    if (!isLoading) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/40">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-white border-t-transparent" />
        </div>
    )
}

export default Loading
