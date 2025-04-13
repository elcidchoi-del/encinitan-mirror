import { Link } from 'react-router-dom';

const TestNavPage: React.FC = () => {
  const showAlert = (message: string) => {
    alert(message);
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Test Alert Buttons</h1>
      
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Simple Alert Buttons:</h2>
        <div className="space-y-2">
          <div>
            <button 
              onClick={() => showAlert('Button 1 clicked!')}
              className="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Test Button 1
            </button>
          </div>
          <div>
            <button 
              onClick={() => showAlert('Button 2 clicked!')}
              className="bg-green-500 text-white px-4 py-2 rounded"
            >
              Test Button 2
            </button>
          </div>
        </div>
      </div>
      
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">JavaScript Alert Buttons:</h2>
        <div className="space-y-2">
          <div>
            <button 
              onClick={() => showAlert('Debug 1 clicked!')}
              className="px-4 py-2 bg-red-500 text-white rounded"
            >
              Debug Button 1
            </button>
          </div>
          <div>
            <button 
              onClick={() => showAlert('Debug 2 clicked!')}
              className="px-4 py-2 bg-red-500 text-white rounded"
            >
              Debug Button 2
            </button>
          </div>
        </div>
      </div>

      <div>
        <button 
          onClick={() => showAlert('Back button clicked!')}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Test Back Button
        </button>
      </div>
    </div>
  );
};

export default TestNavPage; 