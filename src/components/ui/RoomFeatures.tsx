import React from 'react';

interface RoomFeature {
  icon: React.ReactNode;
  label: string;
}

interface RoomFeaturesProps {
  features: RoomFeature[];
  title?: string;
}

const RoomFeatures: React.FC<RoomFeaturesProps> = ({ features, title = "Room Features" }) => {
  if (!features || features.length === 0) {
    return null;
  }

  return (
    <div className="bg-stone-50 p-6 rounded-md">
      <h3 className="text-xl font-semibold mb-4 text-[#963D33]">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="text-[#963D33]">
              {feature.icon}
            </div>
            <span className="text-sm text-stone-700">{feature.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoomFeatures; 