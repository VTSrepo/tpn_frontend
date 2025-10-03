import React from 'react';
import '../UI/Home.css';

function HomePage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 bg-gradient-to-b from-orange-100 to-yellow-200 min-h-screen">
      <header className="text-center mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-orange-800 mb-4">
          தேப்பெருமாநல்லூர் நரசிம்ம ஜயந்தி மஹோத்ஸவம்
        </h1>
        <p className="text-lg sm:text-xl text-gray-700 italic">
          "அளந்திட்ட தூணை அவன் தட்ட ஆங்கே வளர்ந்திட்டு வாளுகிர் சிங்க உருவாய் உளந்தொட்டு இரணியன் ஒண் மார்வகலம் பிளந்திட்ட கைகளால் சப்பாணி"
        </p>
        <p className="text-base sm:text-lg text-gray-600 mt-2">— பெரியாழ்வார்</p>
      </header>
      <div className="event-image h-64 sm:h-96 rounded-lg mb-8"></div>
      <section className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-semibold text-orange-700 mb-4">
          பிரகலாத சரித்திர நாட்டிய நாடகம்
        </h2>
        <p className="text-gray-700 mb-4">
          தேப்பெருமாநல்லூர் பிராச்சீன சம்பிரதாய நாட்டிய நாடக மன்றம் நடத்தும் <strong>ஶ்ரீ நரசிம்ம ஜயந்தி மஹோத்ஸவத்தின்</strong> முக்கிய நிகழ்வு:
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li><strong>நாள்:</strong> ஜூன் 10, 2025, செவ்வாய்க்கிழமை</li>
          <li><strong>நேரம்:</strong> இரவு 10:00 மணி முதல் மறுநாள் அதிகாலை (சுவாமி வேஷத்துடன் நிறைவு)</li>
          <li><strong>இடம்:</strong> ஶ்ரீ லட்சுமி நாராயண வரதராஜ பெருமாள் கோயில், தேப்பெருமாநல்லூர்</li>
        </ul>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-orange-700 mb-4">
          தேப்பெருமாநல்லூர் பற்றி
        </h2>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>தஞ்சை மாவட்டம், திருவிடைமருதூர் வட்டத்தில் அமைந்த பிராச்சீன கிராமம். கும்பகோணத்திலிருந்து 7 கி.மீ., உப்பிலியப்பன் கோவிலிலிருந்து 2 கி.மீ. தொலைவில்.</li>
            <li>மறுபிறவி இல்லாத சிவன் ஸ்தலமான வேதாந்த நாயகி சமேத விஸ்வநாத ஸ்வாமி கோயில், லட்சுமி நாராயண பெருமாள் கோயில், சுந்தர மஹாகாளி அம்மன் கோயில் ஆகியவை பிரசித்தி பெற்றவை.</li>
            <li>"அன்னதான சிவன்" என காஞ்சி மஹாபெரியவா குறிப்பிட்ட ராமஸ்வாமி அய்யர் வாழ்ந்த ஊர்; முதல் அன்னதானம் இந்த பெருமாள் கோயில் உற்சவத்தில்.</li>
          </ul>
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-orange-700 mb-4">
          ஶ்ரீ லட்சுமி நாராயண வரதராஜ பெருமாள் கோயில்
        </h2>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>மூன்றாம் ராஜராஜ சோழனால் கட்டப்பட்டது.</li>
            <li>காஞ்சி காமகோடி பீடத்தின் 59வது மடாதிபதி ஶ்ரீ பகவன்நாம போதேந்திர சரஸ்வதி சுவாமிகளால் பிரதிஷ்டை செய்யப்பட்ட ஶ்ரீ வரதராஜ பெருமாள் உடன் இரண்டு மூலவர்கள்.</li>
          </ul>
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-orange-700 mb-4">
          தேப்பெருமாநல்லூர் பாகவத மேளா
        </h2>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>குச்சிப்புடி ஸ்ரீமான் வேங்கடராம சாஸ்திரிகளால் சரபோஜி மகாராஜா காலத்தில் ஆரம்பிக்கப்பட்டு, பல நூற்றாண்டுகளாக அக்ரஹார மக்களால் நடத்தப்படுகிறது.</li>
            <li>நாட்டிய நாடகம் தெலுங்கு பாடல்கள், சமஸ்கிருத வசனங்கள், தமிழ் மொழிபெயர்ப்பு என மூன்று மொழிகளில் அமைந்த சிறப்பு.</li>
            <li>ஸ்ரீமான் நாராயண ஐயர் 50 ஆண்டுகளுக்கு முன் தமிழ் மொழிபெயர்ப்பை இணைத்தார்.</li>
          </ul>
        </div>
      </section>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-orange-700 mb-4">
          நாட்டிய நாடக சிறப்புகள்
        </h2>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>வைகுண்டத்தில் சனகாதி முனிவர்கள், ஜய-விஜயர் சாபம், விமோசன காட்சிகள்.</li>
            <li>இரணியாக்க்ஷனை வராக அவதாரத்தில் மஹாவிஷ்ணு சம்ஹரித்தல், இரணியன் பிரம்மாவிடம் வரம் பெறுதல்.</li>
            <li>இரணியன் மனைவி லீலாவதி இந்திரனால் கவரப்பட்டு நாரதரால் மீட்கப்படுதல்.</li>
            <li>பிரகலாதன் கருவில் நாரதர் உபதேசம் கேட்டு ஹரிபக்தனான காட்சி.</li>
            <li>நரசிம்ம ஸ்வாமி திருமுகம் பட்டாச்சாரியாரால் நாடகத்தில் சுவாமி வேஷத்திற்கு கட்டப்படுதல்.</li>
            <li>நரசிம்ம அவதாரம் க்ஷணத்தில் தோன்றி பக்தர்களை ஆசீர்வதித்து கர்ப்ப கிரகத்திற்கு திரும்புதல்.</li>
            <li>இரணியன் நரசிம்மரை சரணடையும் காட்சி, நம்மாழ்வார் பாசுரத்துடன் நிறைவு.</li>
          </ul>
        </div>
      </section>
      <section className="flex flex-col justify-center items-center min-h-screen text-center mb-8">
  <h2 className="text-2xl font-semibold text-orange-700 mb-4">
    நேரலை ஒளிபரப்பு
  </h2>
  <p className="text-center text-gray-600">
    இந்த ஆண்டும் <strong>ஆன்மீக சாரல்</strong> YouTube சேனலில் நேரலை ஒளிபரப்பு!
  </p>
  <a
    href="https://www.youtube.com"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-orange-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-orange-700 transition"
  >
    இப்போது பார்க்கவும்
  </a>
</section>
      <footer className="text-center text-gray-600">
        <p className="text-lg">
          அனைவரும் வருக 🙏🏻 நரசிம்மர் அருள் பெறுக 🙏🏻
        </p>
      </footer>
    </div>
  );
}

export default HomePage;