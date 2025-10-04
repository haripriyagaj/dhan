// src/pages/VolunteerCampaign.jsx
import React, { useRef, useState, useEffect } from "react";
import { 
  FaUndo, FaRedo, FaBold, FaItalic, FaUnderline, FaStrikethrough,
  FaAlignLeft, FaAlignCenter, FaAlignRight, FaAlignJustify,
  FaListUl, FaListOl, FaQuoteRight, FaLink, FaImage,
  FaVideo, FaSmile, FaOutdent, FaIndent, FaMinus, FaEllipsisH,
  FaCog, FaCloud, FaEye, FaFont, FaPalette, FaHighlighter
} from "react-icons/fa";

const VolunteerCampaign = () => {
  const editorRef = useRef(null);
  const titleRef = useRef(null);

  const [overlayVisible, setOverlayVisible] = useState(null);
  const [preview, setPreview] = useState(false);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false
  });

  // Save editor state to history
  const saveState = () => {
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(content);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  // Initialize with empty state
  useEffect(() => {
    if (editorRef.current) {
      const initialContent = editorRef.current.innerHTML;
      setHistory([initialContent]);
      setHistoryIndex(0);
    }
  }, []);

  // Update active formats when selection changes
  useEffect(() => {
    const updateActiveFormats = () => {
      if (document.queryCommandState) {
        setActiveFormats({
          bold: document.queryCommandState('bold'),
          italic: document.queryCommandState('italic'),
          underline: document.queryCommandState('underline'),
          strikethrough: document.queryCommandState('strikeThrough')
        });
      }
    };

    document.addEventListener('selectionchange', updateActiveFormats);
    return () => document.removeEventListener('selectionchange', updateActiveFormats);
  }, []);

  const formatText = (command, value = null) => {
    saveState();
    document.execCommand(command, false, value);
    editorRef.current.focus();
    
    // Update active formats immediately after command
    setTimeout(() => {
      if (document.queryCommandState) {
        setActiveFormats({
          bold: document.queryCommandState('bold'),
          italic: document.queryCommandState('italic'),
          underline: document.queryCommandState('underline'),
          strikethrough: document.queryCommandState('strikeThrough')
        });
      }
    }, 0);
  };

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      if (editorRef.current) {
        editorRef.current.innerHTML = history[newIndex];
      }
    }
  };

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      if (editorRef.current) {
        editorRef.current.innerHTML = history[newIndex];
      }
    }
  };

  const insertLink = () => {
    const url = prompt("Enter URL");
    if (url) {
      // Check if text is selected
      const selection = window.getSelection();
      if (selection.toString().trim() === "") {
        alert("Please select some text to create a link");
        return;
      }
      formatText("createLink", url);
    }
  };

  const insertImage = () => {
    const url = prompt("Enter Image URL");
    if (url) {
      // Validate URL
      if (!url.match(/\.(jpeg|jpg|gif|png|webp)$/i)) {
        alert("Please enter a valid image URL (JPEG, JPG, GIF, PNG, WEBP)");
        return;
      }
      formatText("insertImage", url);
    }
  };

  const insertVideo = () => {
    const url = prompt("Enter Video Embed URL");
    if (url) {
      // Basic URL validation
      if (!url.startsWith('http')) {
        alert("Please enter a valid URL starting with http or https");
        return;
      }
      formatText("insertHTML", `<div class="video-container"><iframe width="560" height="315" src="${url}" frameborder="0" allowfullscreen></iframe></div>`);
    }
  };

  const insertEmoji = () => {
    const emoji = prompt("Enter emoji");
    if (emoji) formatText("insertText", emoji);
  };

  const changeTextColor = (color) => {
    formatText("foreColor", color);
  };

  const changeHighlightColor = (color) => {
    formatText("hiliteColor", color);
  };

  const insertHR = () => formatText("insertHorizontalRule");
  
  const handleDraw = () => alert("Drawing tool not implemented.");
  const handleMore = () => alert("More options...");
  const handleSettings = () => alert("Settings...");

  const OverlayMenu = ({ children }) => (
    <div className="absolute top-10 left-0 bg-white shadow-lg border rounded p-2 flex flex-col gap-1 z-50 min-w-[120px]">
      {children}
    </div>
  );

  const ColorPicker = ({ onColorSelect, type = "text" }) => (
    <div className="absolute top-10 left-0 bg-white shadow-lg border rounded p-3 z-50 grid grid-cols-4 gap-1 min-w-[140px]">
      {[
        "#000000", "#FF0000", "#00FF00", "#0000FF", 
        "#FFFF00", "#FF00FF", "#00FFFF", "#FFA500",
        "#800080", "#008000", "#800000", "#008080",
        "#FFC0CB", "#A52A2A", "#EE82EE", "#FFFFFF"
      ].map(color => (
        <button
          key={color}
          className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
          style={{ backgroundColor: color }}
          onClick={() => onColorSelect(color)}
          title={color}
        />
      ))}
    </div>
  );

  return (
    <div className="flex flex-col h-screen bg-gray-200">
      {/* Fixed Top Bar */}
      <div className="flex flex-col sticky top-0 z-50 bg-white border-b border-orange-400">
        {/* Editable Title */}
        <div className="flex items-center px-4 py-3 relative border-b border-orange-300">
          <h1
            ref={titleRef}
            contentEditable
            suppressContentEditableWarning
            className="text-2xl font-bold outline-none w-full"
            onFocus={(e) => {
              if (e.target.innerText === "Enter Title Here") e.target.innerText = "";
            }}
            onBlur={(e) => {
              if (e.target.innerText.trim() === "") e.target.innerText = "Enter Title Here";
            }}
          >
            Enter Title Here
          </h1>
          <FaCloud className="ml-auto text-gray-500 cursor-pointer hover:text-orange-500" title="Auto-save" />
        </div>

        {/* Toolbar */}
        <div className="flex items-center flex-wrap gap-2 px-4 py-2 text-gray-600 overflow-x-auto relative">
          {/* Undo/Redo */}
          <button 
            className={`p-1 rounded hover:bg-gray-100 ${historyIndex <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={undo}
            disabled={historyIndex <= 0}
            title="Undo"
          >
            <FaUndo />
          </button>
          <button 
            className={`p-1 rounded hover:bg-gray-100 ${historyIndex >= history.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={redo}
            disabled={historyIndex >= history.length - 1}
            title="Redo"
          >
            <FaRedo />
          </button>
          <span className="mx-1 border-l h-5"></span>

          {/* Font Type */}
          <div className="relative" onMouseLeave={() => setOverlayVisible(null)}>
            <button
              className="border px-2 py-1 rounded hover:bg-gray-100 flex items-center gap-1"
              onMouseEnter={() => setOverlayVisible("font")}
              title="Font Family"
            >
              <FaFont />
            </button>
            {overlayVisible === "font" && (
              <OverlayMenu>
                {["Arial", "Times New Roman", "Courier New", "Verdana", "Georgia", "Helvetica"].map(f => (
                  <button 
                    key={f} 
                    className="px-2 py-1 hover:bg-orange-100 rounded text-left w-full text-sm"
                    onClick={() => formatText("fontName", f)}
                    style={{ fontFamily: f }}
                  >
                    {f}
                  </button>
                ))}
              </OverlayMenu>
            )}
          </div>

          {/* Font Size */}
          <div className="relative" onMouseLeave={() => setOverlayVisible(null)}>
            <button
              className="border px-2 py-1 rounded hover:bg-gray-100 flex items-center gap-1"
              onMouseEnter={() => setOverlayVisible("size")}
              title="Font Size"
            >
              <span className="text-xs font-bold">A</span>
            </button>
            {overlayVisible === "size" && (
              <OverlayMenu>
                {[1, 2, 3, 4, 5, 6, 7].map(s => (
                  <button 
                    key={s} 
                    className="px-2 py-1 hover:bg-orange-100 rounded text-left w-full text-sm"
                    onClick={() => formatText("fontSize", s)}
                  >
                    <span style={{ fontSize: `${s + 8}px` }}>Size {s}</span>
                  </button>
                ))}
              </OverlayMenu>
            )}
          </div>

          {/* Paragraph */}
          <div className="relative" onMouseLeave={() => setOverlayVisible(null)}>
            <button
              className="border px-2 py-1 rounded hover:bg-gray-100"
              onMouseEnter={() => setOverlayVisible("paragraph")}
              title="Paragraph Format"
            >
              P
            </button>
            {overlayVisible === "paragraph" && (
              <OverlayMenu>
                {["p", "h1", "h2", "h3", "h4", "blockquote"].map(p => (
                  <button 
                    key={p} 
                    className="px-2 py-1 hover:bg-orange-100 rounded text-left w-full text-sm"
                    onClick={() => formatText("formatBlock", `<${p}>`)}
                  >
                    {p === "p" ? "Normal" : p.toUpperCase()}
                  </button>
                ))}
              </OverlayMenu>
            )}
          </div>

          <span className="mx-1 border-l h-5"></span>

          {/* Text Styles */}
          <button 
            className={`p-1 rounded hover:bg-gray-100 ${activeFormats.bold ? 'bg-orange-200 text-orange-600' : ''}`}
            onClick={() => formatText("bold")}
            title="Bold"
          >
            <FaBold />
          </button>
          <button 
            className={`p-1 rounded hover:bg-gray-100 ${activeFormats.italic ? 'bg-orange-200 text-orange-600' : ''}`}
            onClick={() => formatText("italic")}
            title="Italic"
          >
            <FaItalic />
          </button>
          <button 
            className={`p-1 rounded hover:bg-gray-100 ${activeFormats.underline ? 'bg-orange-200 text-orange-600' : ''}`}
            onClick={() => formatText("underline")}
            title="Underline"
          >
            <FaUnderline />
          </button>
          <button 
            className={`p-1 rounded hover:bg-gray-100 ${activeFormats.strikethrough ? 'bg-orange-200 text-orange-600' : ''}`}
            onClick={() => formatText("strikeThrough")}
            title="Strikethrough"
          >
            <FaStrikethrough />
          </button>

          <span className="mx-1 border-l h-5"></span>

          {/* Text Color */}
          <div className="relative" onMouseLeave={() => setOverlayVisible(null)}>
            <button
              className="border px-2 py-1 rounded hover:bg-gray-100"
              onMouseEnter={() => setOverlayVisible("textColor")}
              title="Text Color"
            >
              <FaPalette />
            </button>
            {overlayVisible === "textColor" && (
              <ColorPicker onColorSelect={changeTextColor} type="text" />
            )}
          </div>

          {/* Highlight Color */}
          <div className="relative" onMouseLeave={() => setOverlayVisible(null)}>
            <button
              className="border px-2 py-1 rounded hover:bg-gray-100"
              onMouseEnter={() => setOverlayVisible("highlightColor")}
              title="Highlight Color"
            >
              <FaHighlighter />
            </button>
            {overlayVisible === "highlightColor" && (
              <ColorPicker onColorSelect={changeHighlightColor} type="highlight" />
            )}
          </div>

          <span className="mx-1 border-l h-5"></span>

          {/* Alignment */}
          <div className="relative" onMouseLeave={() => setOverlayVisible(null)}>
            <button 
              className="border px-2 py-1 rounded hover:bg-gray-100" 
              onMouseEnter={() => setOverlayVisible("align")}
              title="Text Alignment"
            >
              Align
            </button>
            {overlayVisible === "align" && (
              <OverlayMenu>
                <button className="p-2 hover:bg-orange-100 rounded" onClick={() => formatText("justifyLeft")} title="Align Left">
                  <FaAlignLeft />
                </button>
                <button className="p-2 hover:bg-orange-100 rounded" onClick={() => formatText("justifyCenter")} title="Align Center">
                  <FaAlignCenter />
                </button>
                <button className="p-2 hover:bg-orange-100 rounded" onClick={() => formatText("justifyRight")} title="Align Right">
                  <FaAlignRight />
                </button>
                <button className="p-2 hover:bg-orange-100 rounded" onClick={() => formatText("justifyFull")} title="Justify">
                  <FaAlignJustify />
                </button>
              </OverlayMenu>
            )}
          </div>

          <span className="mx-1 border-l h-5"></span>

          {/* Media & Lists */}
          <button className="p-1 rounded hover:bg-gray-100" onClick={insertLink} title="Insert Link">
            <FaLink />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={insertImage} title="Insert Image">
            <FaImage />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={insertVideo} title="Insert Video">
            <FaVideo />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={insertEmoji} title="Insert Emoji">
            <FaSmile />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={() => formatText("insertUnorderedList")} title="Bullet List">
            <FaListUl />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={() => formatText("insertOrderedList")} title="Numbered List">
            <FaListOl />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={() => formatText("outdent")} title="Outdent">
            <FaOutdent />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={() => formatText("indent")} title="Indent">
            <FaIndent />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={() => formatText("formatBlock", "<blockquote>")} title="Blockquote">
            <FaQuoteRight />
          </button>
          <button className="p-1 rounded hover:bg-gray-100" onClick={insertHR} title="Horizontal Line">
            <FaMinus />
          </button>

          {/* Preview & Settings */}
          <button 
            className={`p-1 rounded hover:bg-gray-100 ml-2 ${preview ? 'bg-orange-200 text-orange-600' : ''}`}
            onClick={() => setPreview(!preview)}
            title={preview ? "Edit Mode" : "Preview Mode"}
          >
            <FaEye />
          </button>
          <button className="p-1 rounded hover:bg-gray-100 ml-auto" onClick={handleSettings} title="Settings">
            <FaCog />
          </button>
        </div>
      </div>

      {/* Scrollable A4 Editor */}
      <div className="flex-1 flex justify-center overflow-auto p-4 bg-gray-200">
        <div
          ref={editorRef}
          contentEditable={!preview}
          suppressContentEditableWarning
          className={`w-[80%] max-w-4xl bg-white shadow-inner rounded p-8 text-lg leading-relaxed outline-none overflow-auto scrollbar-thin scrollbar-thumb-gray-400 min-h-[600px] ${
            preview ? 'cursor-default' : 'cursor-text'
          }`}
          style={{ 
            minHeight: "842px", // A4 height equivalent
            boxShadow: "0 0 0 1px rgba(0,0,0,0.1)"
          }}
          onInput={saveState}
          onFocus={(e) => {
            if (e.target.innerText === "Start writing your blog post here...") e.target.innerText = "";
          }}
          onBlur={(e) => {
            if (e.target.innerText.trim() === "") e.target.innerText = "Start writing your blog post here...";
          }}
        >
          Start writing your blog post here...
        </div>
      </div>

      {/* Add some basic styles for the editor content */}
      <style jsx>{`
        .video-container {
          margin: 1rem 0;
          text-align: center;
        }
        .video-container iframe {
          max-width: 100%;
        }
        blockquote {
          border-left: 4px solid #f97316;
          padding-left: 1rem;
          margin: 1rem 0;
          font-style: italic;
          color: #666;
        }
      `}</style>
    </div>
  );
};

export default VolunteerCampaign;