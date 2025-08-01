import fetch from 'node-fetch'; 

const fetchGooglePage = async () => {
  try {
    const response = await fetch('https://www.google.com');
    const body = await response.text(); 
    console.log('✅ Google Page HTML Content:');
    console.log(body.slice(0, 500)); 
  } catch (error) {
    console.error('❌ Error fetching Google page:', error);
  }
};

fetchGooglePage();