const PremiumPage = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-[500px] relative">
        {/* Close Button */}
        <button
          className="absolute top-3 right-4 text-gray-600 hover:text-black text-xl"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">Go Premium</h2>

        <div className="space-y-3">
          <div className="p-3 border rounded-lg cursor-pointer hover:bg-amber-300">
            <h3 className="font-semibold">Monthly Plan</h3>
            <p className="text-sm text-gray-600">₹99 / month</p>
          </div>
          <div className="p-3 border rounded-lg cursor-pointer hover:bg-amber-300">
            <h3 className="font-semibold">Annual Plan</h3>
            <p className="text-sm text-gray-600">₹999 / year</p>
          </div>
        </div>

        <button className="mt-5 w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600">
          Continue to Payment
        </button>
      </div>
    </div>
  );
};

export default PremiumPage;
