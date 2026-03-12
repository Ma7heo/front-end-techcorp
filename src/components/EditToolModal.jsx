import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';
import { useEditTool } from '../hooks/useTools';

export default function EditToolModal({ tool, isOpen, onClose }) {
  const editToolMutation = useEditTool();
  
  const [formData, setFormData] = useState({
    name: '', vendor: '', category: 'Development', owner_department: 'Engineering', 
    monthly_cost: '', status: 'active', website_url: ''
  });

  useEffect(() => {
    if (tool) {
      setFormData({
        name: tool.name || '',
        vendor: tool.vendor || '',
        category: tool.category || 'Development',
        owner_department: tool.owner_department || 'Engineering',
        monthly_cost: tool.monthly_cost || '',
        status: tool.status || 'active',
        website_url: tool.website_url || ''
      });
    }
  }, [tool]);

  if (!isOpen || !tool) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    editToolMutation.mutate(
      { id: tool.id, ...formData, monthly_cost: parseFloat(formData.monthly_cost) || 0 },
      { onSuccess: () => onClose() }
    );
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gray-50/50">
          <h2 className="font-bold text-slate-900 text-lg">Edit Tool</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Tool Name *</label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Vendor</label>
              <input type="text" name="vendor" value={formData.vendor} onChange={handleChange} className="w-full p-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Cost (€) *</label>
              <input required type="number" min="0" name="monthly_cost" value={formData.monthly_cost} onChange={handleChange} className="w-full p-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full p-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Communication">Communication</option>
                <option value="Productivity">Productivity</option>
                <option value="Project Management">Project Management</option>
                <option value="Sales & Marketing">Sales & Marketing</option>
                <option value="Analytics">Analytics</option>
                <option value="Security">Security</option>
                <option value="Finance">Finance</option>
                <option value="HR">HR</option>
              </select>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
              <select name="owner_department" value={formData.owner_department} onChange={handleChange} className="w-full p-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="Operations">Operations</option>
                <option value="Communication">Communication</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full p-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="active">Active</option>
                <option value="expiring">Expiring</option>
                <option value="unused">Unused</option>
              </select>
            </div>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center justify-end gap-3 shrink-0">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 bg-white border border-gray-300 rounded-lg transition-colors">
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={editToolMutation.isPending}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors disabled:opacity-50"
          >
            {editToolMutation.isPending ? 'Saving...' : <><Save className="w-4 h-4" /> Save Changes</>}
          </button>
        </div>
      </div>
    </div>
  );
}