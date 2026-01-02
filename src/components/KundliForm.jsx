import { useState } from 'react';
import axios from 'axios';

const KundliForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    dob: '',
    tob: '',
    place: ''
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleVoiceInput = (field) => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'hi-IN';
    recognition.onresult = (event) => {
      const value = event.results[0][0].transcript;
      setFormData((prev) => ({ ...prev, [field]: value }));
    };
    recognition.start();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/generate-kundli', formData, {
        responseType: 'blob'
      });

      const file = new Blob([res.data], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(file);

      // Auto-download PDF
      const link = document.createElement('a');
      link.href = fileURL;
      link.download = `kundli_${formData.name || 'output'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('❌ कुंडली बनाने में समस्या:', err);
    }
  };

  return (
    <div className="bg-yellow-50 p-5 rounded-lg shadow-lg border border-orange-300">
      <h2 className="text-xl font-bold text-red-800 mb-4">🔯 कुंडली जनरेट करें</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-semibold">नाम:</label>
          <div className="flex gap-2">
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="border p-2 w-full rounded" />
            <button type="button" onClick={() => handleVoiceInput('name')} className="text-blue-600">🎤</button>
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold">जन्म तिथि:</label>
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} required className="border p-2 w-full rounded" />
        </div>
        <div>
          <label className="text-sm font-semibold">जन्म समय:</label>
          <input type="time" name="tob" value={formData.tob} onChange={handleChange} required className="border p-2 w-full rounded" />
        </div>
        <div>
          <label className="text-sm font-semibold">जन्म स्थान:</label>
          <div className="flex gap-2">
            <input type="text" name="place" value={formData.place} onChange={handleChange} required className="border p-2 w-full rounded" />
            <button type="button" onClick={() => handleVoiceInput('place')} className="text-blue-600">🎤</button>
          </div>
        </div>
        <button type="submit" className="bg-orange-600 text-white py-2 rounded hover:bg-orange-700">🔮 कुंडली बनाएं</button>
      </form>
    </div>
  );
};

export default KundliForm;