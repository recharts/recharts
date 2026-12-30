import{r as p,R as t}from"./iframe-JM72F1Sa.js";import{L as n}from"./LineChart-BaH4jig0.js";import{R as s}from"./zIndexSlice-B9GomPeq.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CcOMk0Pt.js";import{X as d}from"./XAxis-CJlrnCfv.js";import{Y as y}from"./YAxis-E9cMDzmW.js";import{L as u}from"./Legend-D2DEJlDh.js";import{L as h}from"./Line-Ggldaya3.js";import{T as g}from"./Tooltip-cHv8uB9s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BoH10ey3.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BruZzWIN.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./viewport-DhOfJVBU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./getTicks-JOIZ3cNE.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./Layer-BSz83lEY.js";import"./Label-Dz5CpRWf.js";import"./types-BleA0igh.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DTB3-UvZ.js";import"./step-CU6g2b6k.js";import"./useAnimationId-CpEyv01l.js";import"./dataEntryStyles-DFqv3yfa.js";import"./ActivePoints-BP66RvmH.js";import"./Dot-tW8yIF8B.js";import"./activeStyles-B77PHig1.js";import"./ErrorBarContext-hT3hp6yE.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./useIsDotOffScreen-CUN1Sm1D.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./useEffectiveDataKey-BySj-hrB.js";import"./Cross-BS9UCocP.js";import"./Rectangle-Ccnhz6G8.js";import"./util-Dxo8gN5i.js";import"./Sector-BhYcpKQH.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
