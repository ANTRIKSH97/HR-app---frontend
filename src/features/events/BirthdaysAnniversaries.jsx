import React, { useState, useEffect } from "react";
import { Card, CardBody } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { Gift, Briefcase } from "lucide-react";
import SimpleHeader from "../../components/shared/SimpleHeader"; // SimpleHeader ko import karein
import { brand } from "../../lib/config"; // Brand colors ko import karein
import { getBirthdaysAndAnniversaries } from '../../lib/api';


// Ab yeh component 'people' prop nahi lega
function BirthdaysAnniversaries({ onSendWishes }) {
  // Step 1: Naye states banayein API se mile data ke liye
  const [birthdays, setBirthdays] = useState([]);
  const [anniversaries, setAnniversaries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Step 2: useEffect ka istemaal karke component load hote hi data fetch karein
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Apne API tool ko call karein
        const response = await getBirthdaysAndAnniversaries();
        
        // API se mile data ko alag-alag state mein daal do
        // Note: Yeh 'response.birthdays' aur 'response.anniversaries' backend se aane wale data ke structure par depend karega
        setBirthdays(response.upcomingBirthdays || []);
        setAnniversaries(response.workAnniversaries || []);
      } catch (err) {
        setError("Birthdays aur Anniversaries ka data fetch nahi ho saka.");
        console.error(err);
      } finally {
        setIsLoading(false); // Loading khatm
      }
    };

    fetchData();
  }, []); // [] ka matlab hai yeh code sirf ek baar chalega

  // Step 3: Loading aur Error state ko handle karein
  if (isLoading) {
    return <p>Loading events...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  // Step 4: Naye states (birthdays, anniversaries) ka istemaal karke UI dikhayein
  return (
    <Card>
      <CardBody>
        <SimpleHeader title="Birthdays & Anniversaries" />
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
              <Gift size={18} /> Upcoming Birthdays
            </h3>
            <ul className="space-y-3">
              {birthdays.map((bday) => (
                <li key={bday.id} className="p-3 rounded-xl border flex items-center gap-3" style={{ borderColor: brand.border }}>
                  <img src={bday.photo} alt={bday.name} className="w-10 h-10 rounded-full object-cover" />
                  <AvatarPlaceholder name={bday.fullName} />
                  <div>
                    <div className="font-medium">{bday.fullName}</div>
                    <div className="text-xs text-red-500 font-semibold"></div>
                    <div className="text-xs text-gray-500">{bday.role}</div>
                    <div className="text-xs" style={{ color: brand.accentRed }}>
                      {/* Date formatting API se aane wale format par depend karegi */}
                       {new Date(bday.date_of_birth).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                    </div>
                  </div>
                  <Button v="subtle" className="ml-auto" onClick={() => onSendWishes({ person: bday, type: "birthday" })}>
                    Send Wishes
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: brand.primary }}>
              <Briefcase size={18} /> Work Anniversaries
            </h3>
            <ul className="space-y-3">
              {anniversaries.map((anniv) => (
                <li key={anniv.id} className="p-3 rounded-xl border flex items-center gap-3" style={{ borderColor: brand.border }}>
                  <img src={anniv.photo} alt={anniv.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-medium">{anniv.name}</div>
                    <div className="text-xs text-gray-500">{anniv.role}</div>
                    <div className="text-xs" style={{ color: brand.accentRed }}>
                      {new Date(anniv.date).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                      {' '}({anniv.years} years)
                    </div>
                  </div>
                  <Button v-="subtle" className="ml-auto" onClick={() => onSendWishes({ person: anniv, type: "anniversary" })}>
                    Send Wishes
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export default BirthdaysAnniversaries;