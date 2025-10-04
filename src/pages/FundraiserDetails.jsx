import React, { useState } from 'react';
import { FaShare, FaFileAlt, FaNewspaper, FaComment, FaPlus, FaFacebook, FaWhatsapp, FaTwitter, FaLink, FaEnvelope } from 'react-icons/fa';
import sickPatientImage from '../assets/sickpatient.jpg';
const ProgressBar = ({ percent }) => (
  <div style={{
    background: '#f3f3f3',
    borderRadius: '10px',
    width: '100%',
    height: '10px',
    margin: '8px 0',
  }}>
    <div style={{
      width: `${percent}%`,
      height: '10px',
      borderRadius: '10px',
      background: '#66e0a0',
      transition: 'width 0.4s ease',
    }}></div>
  </div>
);

const Supporters = ({ number }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontWeight: 700, fontSize: 22 }}>{number}</div>
    <div style={{ fontSize: 13, color: '#666' }}>supporters</div>
  </div>
);

const DaysLeft = ({ days }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontWeight: 700, fontSize: 22 }}>{days}</div>
    <div style={{ fontSize: 13, color: '#666' }}>Days left</div>
  </div>
);

const ShareModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const shareOptions = [
    { icon: <FaFacebook />, name: 'Facebook', color: '#1877F2' },
    { icon: <FaWhatsapp />, name: 'WhatsApp', color: '#25D366' },
    { icon: <FaTwitter />, name: 'Twitter', color: '#1DA1F2' },
    { icon: <FaEnvelope />, name: 'Email', color: '#EA4335' },
    { icon: <FaLink />, name: 'Copy Link', color: '#666' },
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
    }}>
      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '12px',
        width: '300px',
        textAlign: 'center',
      }}>
        <h3 style={{ marginBottom: '20px' }}>Share this fundraiser</h3>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '20px' }}>
          {shareOptions.map((option, index) => (
            <button
              key={index}
              style={{
                background: option.color,
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                cursor: 'pointer',
              }}
              onClick={() => alert(`Sharing via ${option.name}`)}
            >
              {option.icon}
            </button>
          ))}
        </div>
        <button
          onClick={onClose}
          style={{
            background: '#f0f0f0',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

const FundraiserDetails = () => {
  const [activeSection, setActiveSection] = useState('about');
  const [showShareModal, setShowShareModal] = useState(false);

  const campaignData = {
    image: sickPatientImage,
    raised: 14306,
    goal: 800000,
    supporters: 21,
    daysLeft: 43,
    campaigner: {
      name: "Nagraj Robin",
      location: "Bidar",
      img: "https://assets.crowdfundingpage.com/campaigner-avatar.jpg"
    },
    beneficiary: "Shivansh",
    about: `This fundraiser is to support Shivansh, an infant in critical condition, who is currently hospitalized and requires urgent medical attention. All contributions will directly support his medical bills and recovery process.`,
    documents: [
      { name: "Medical Report.pdf", date: "2024-01-15" },
      { name: "Hospital Bills.pdf", date: "2024-01-20" },
      { name: "Identity Proof.pdf", date: "2024-01-10" }
    ],
    updates: [
      { title: "Treatment Update", date: "2024-01-25", content: "Shivansh has shown improvement in his condition. Doctors are monitoring closely." },
      { title: "Fundraising Progress", date: "2024-01-20", content: "We've reached 15% of our goal. Thank you for your support!" }
    ],
    comments: [],
    topContributors: [
      { name: "Anonymous", amount: "₹5,000" },
      { name: "Priya Sharma", amount: "₹3,000" },
      { name: "Rahul Kumar", amount: "₹2,500" },
      { name: "Anonymous", amount: "₹2,000" },
      { name: "Meena Patel", amount: "₹1,500" }
    ]
  };

  const progressPercent = ((campaignData.raised / campaignData.goal) * 100).toFixed(1);

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'about':
        return (
          <div>
            <h2 style={{ marginTop: 30, fontWeight: 700, marginBottom: 12 }}>About the Fundraiser</h2>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: '#333', marginBottom: 18 }}>
              {campaignData.about}
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: '#333' }}>
              Please feel free to contact Nagarajan for any queries or additional information about this fundraiser.
            </p>
          </div>
        );
      
      case 'documents':
        return (
          <div>
            <h2 style={{ marginTop: 30, fontWeight: 700, marginBottom: 20 }}>Documents</h2>
            {campaignData.documents.map((doc, index) => (
              <div key={index} style={{
                padding: '15px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                marginBottom: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <FaFileAlt style={{ color: '#666', fontSize: '20px' }} />
                <div>
                  <div style={{ fontWeight: '600' }}>{doc.name}</div>
                  <div style={{ fontSize: '14px', color: '#666' }}>Uploaded: {doc.date}</div>
                </div>
                <button style={{
                  marginLeft: 'auto',
                  background: '#19ae6f',
                  color: 'white',
                  border: 'none',
                  padding: '8px 15px',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>
                  View
                </button>
              </div>
            ))}
          </div>
        );
      
      case 'updates':
        return (
          <div>
            <h2 style={{ marginTop: 30, fontWeight: 700, marginBottom: 20 }}>Updates</h2>
            {campaignData.updates.map((update, index) => (
              <div key={index} style={{
                padding: '20px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                marginBottom: '15px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h3 style={{ margin: 0, fontWeight: '600' }}>{update.title}</h3>
                  <span style={{ color: '#666', fontSize: '14px' }}>{update.date}</span>
                </div>
                <p style={{ margin: 0, lineHeight: '1.6' }}>{update.content}</p>
              </div>
            ))}
          </div>
        );
      
      case 'comments':
        return (
          <div>
            <h2 style={{ marginTop: 30, fontWeight: 700, marginBottom: 20 }}>Comments ({campaignData.comments.length})</h2>
            {campaignData.comments.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                No comments yet. Be the first to comment!
              </div>
            ) : (
              campaignData.comments.map((comment, index) => (
                <div key={index} style={{
                  padding: '15px',
                  borderBottom: '1px solid #e0e0e0'
                }}>
                  {comment}
                </div>
              ))
            )}
            <div style={{ marginTop: '20px' }}>
              <textarea 
                placeholder="Add a comment..."
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '5px',
                  minHeight: '80px',
                  resize: 'vertical'
                }}
              />
              <button style={{
                background: '#19ae6f',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '5px',
                marginTop: '10px',
                cursor: 'pointer'
              }}>
                Post Comment
              </button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div style={{
      width: '100vw',
      minHeight: '100vh',
      background: '#eef2f5',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-start',
      padding: '40px 20px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        maxWidth: 1000,
        width: '100%',
        display: 'flex',
        flexWrap: 'wrap',
        background: "#fff",
        borderRadius: 12,
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(60,72,88,.06)',
        fontFamily: 'sans-serif',
      }}>
        
        {/* Left section */}
        <div style={{ flex: '2 1 61%', minWidth: 350, padding: '28px', borderRight: '1px solid #f0f0f0' }}>
          <img
            src={campaignData.image}
            style={{
              width: "100%",
              height: 260,
              borderRadius: 10,
              objectFit: 'cover',
              boxShadow: '0 2px 12px rgba(60,72,88,.08)',
            }}
            alt="Shivansh medical campaign"
          />
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <img src={campaignData.image} alt="Thumbnail" style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover', border: '2px solid #eaeaea' }} />
            <img src={campaignData.image} alt="Thumbnail" style={{ width: 60, height: 60, borderRadius: 8, objectFit: 'cover', border: '2px solid #eaeaea' }} />
          </div>

          {/* Navigation Tabs */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid #e0e0e0',
            marginTop: '30px',
            gap: '20px'
          }}>
            {[
              { key: 'about', label: 'About', icon: <FaFileAlt /> },
              { key: 'documents', label: 'Documents', icon: <FaFileAlt /> },
              { key: 'updates', label: 'Updates', icon: <FaNewspaper /> },
              { key: 'comments', label: `Comments (${campaignData.comments.length})`, icon: <FaComment /> }
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveSection(item.key)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '15px 0',
                  cursor: 'pointer',
                  borderBottom: activeSection === item.key ? '2px solid #19ae6f' : '2px solid transparent',
                  color: activeSection === item.key ? '#19ae6f' : '#666',
                  fontWeight: activeSection === item.key ? '600' : '400',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '16px'
                }}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>

          {/* Section Content */}
          {renderSectionContent()}
        </div>

        {/* Right section */}
        <div style={{
          flex: '1 1 39%',
          minWidth: 300,
          background: '#f9fafb',
          padding: '28px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <button style={{
            width: '100%',
            padding: '16px 0',
            background: '#19ae6f',
            color: '#fff',
            fontWeight: 700,
            fontSize: 18,
            border: 'none',
            borderRadius: 8,
            marginBottom: 18,
            cursor: 'pointer'
          }}>
            ❤ CONTRIBUTE NOW
          </button>

          <div style={{ display: 'flex', gap: 12, marginBottom: 12, width: '100%' }}>
            <span style={{ background: '#fff', padding: "8px 14px", borderRadius: 7, fontSize: 13, border: "1px solid #eef2f4" }}>All Credit & Debit Cards</span>
            <span style={{ background: '#fff', padding: "8px 14px", borderRadius: 7, fontSize: 13, border: "1px solid #eef2f4" }}>UPI</span>
          </div>

          <button 
            style={{
              width: '100%',
              padding: '10px 0',
              background: '#3756a8',
              color: '#fff',
              fontWeight: 500,
              fontSize: 16,
              border: 'none',
              borderRadius: 8,
              marginBottom: 20,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}
            onClick={() => setShowShareModal(true)}
          >
            <FaShare />
            Spread the word
          </button>

          <div style={{ fontSize: 13, color: "#299677", textAlign: "center", marginBottom: 6 }}>
            Every Social media share can bring ₹5000
          </div>

          <div style={{ marginBottom: 14 }}>
            <span style={{ fontSize: 30, fontWeight: 700 }}>₹{campaignData.raised.toLocaleString()}</span>
            <span style={{ color: '#888', fontSize: 17 }}> raised of ₹{campaignData.goal.toLocaleString()} goal</span>
          </div>

          <ProgressBar percent={progressPercent} />

          <div style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'space-between',
            margin: '10px 0 20px 0'
          }}>
            <Supporters number={campaignData.supporters} />
            <DaysLeft days={campaignData.daysLeft} />
          </div>

          {/* Fundraising Team */}
          <div style={{
            width: '100%',
            background: '#fff',
            borderRadius: 9,
            boxShadow: '0 2px 8px rgba(60,72,88,.03)',
            padding: '18px 13px',
            marginBottom: 12
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>Fundraising Team</div>
              <button style={{
                background: '#19ae6f',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '30px',
                height: '30px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}>
                <FaPlus />
              </button>
            </div>
            <div style={{ color: '#666', fontSize: 14 }}>Start a Supporting Fundraiser</div>
          </div>

          {/* Top Contributors */}
          <div style={{
            width: '100%',
            background: '#fff',
            borderRadius: 9,
            boxShadow: '0 2px 8px rgba(60,72,88,.03)',
            padding: '18px 13px',
            marginBottom: 12
          }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: '15px' }}>Top Contributors</div>
            {campaignData.topContributors.map((contributor, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '8px 0',
                borderBottom: index < campaignData.topContributors.length - 1 ? '1px solid #f0f0f0' : 'none'
              }}>
                <div style={{ fontWeight: '600', fontSize: '14px' }}>{contributor.name}</div>
                <div style={{ color: '#19ae6f', fontWeight: '600' }}>{contributor.amount}</div>
              </div>
            ))}
            <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
              Contributed VIA BANK / PAYTM / UPI
            </div>
          </div>

          {/* Campaigner info */}
          <div style={{
            width: '100%',
            background: '#fff',
            borderRadius: 9,
            boxShadow: '0 2px 8px rgba(60,72,88,.03)',
            padding: '18px 13px',
            marginBottom: 12
          }}>
            <div style={{ marginBottom: 8, color: '#aaa', fontSize: 14 }}>Campaigner</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15 }}>{campaignData.campaigner.name}</div>
                <div style={{ color: '#888', fontSize: 13 }}>{campaignData.campaigner.location}</div>
              </div>
              <a style={{ marginLeft: 'auto', fontSize: 12, color: '#2b76e8' }} href={`mailto:contact@demo.com`}>Contact</a>
            </div>
          </div>

          {/* Beneficiary info */}
          <div style={{
            width: '100%',
            background: '#fff',
            borderRadius: 9,
            boxShadow: '0 2px 8px rgba(60,72,88,.03)',
            padding: '18px 13px',
            marginBottom: 12
          }}>
            <div style={{ marginBottom: 8, color: '#aaa', fontSize: 14 }}>Beneficiary</div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{campaignData.beneficiary}</div>
            <div style={{ color: '#888', fontSize: 13 }}>Son</div>
          </div>

          {/* Footer Links */}
          <div style={{ width: '100%', marginTop: '20px' }}>
            <a href="#" style={{
              display: 'block',
              textAlign: 'center',
              color: '#2b76e8',
              fontSize: '14px',
              marginBottom: '15px',
              textDecoration: 'underline'
            }}>
              Click here if you can't find your contribution listed below.
            </a>
            <div style={{ fontSize: '14px', color: '#666', textAlign: 'center' }}>
              Have a question? Check out our <a href="#" style={{ color: '#2b76e8' }}>FAQs page</a> or chat with us on <a href="#" style={{ color: '#2b76e8' }}>Facebook</a> or <a href="#" style={{ color: '#2b76e8' }}>WhatsApp</a>.
            </div>
          </div>
        </div>
      </div>

      <ShareModal isOpen={showShareModal} onClose={() => setShowShareModal(false)} />
    </div>
  );
};

export default FundraiserDetails;