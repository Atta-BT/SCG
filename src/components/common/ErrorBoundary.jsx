import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Uncaught error:', error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
                    <div className="text-center space-y-4 max-w-md px-6">
                        <div className="text-red-400 text-6xl mb-4">!</div>
                        <h1 className="text-2xl font-bold">เกิดข้อผิดพลาดที่ไม่คาดคิด</h1>
                        <p className="text-slate-400 text-sm">
                            {this.state.error?.message || 'แอปพลิเคชันพบปัญหาบางอย่าง'}
                        </p>
                        <div className="flex gap-3 justify-center pt-4">
                            <button
                                onClick={this.handleReset}
                                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm"
                            >
                                ลองใหม่
                            </button>
                            <button
                                onClick={() => window.location.href = '/'}
                                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm"
                            >
                                กลับหน้าหลัก
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
