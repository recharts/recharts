import{r as p,R as t}from"./iframe-BWdtJbf0.js";import{L as m}from"./LineChart-FckbCnZN.js";import{R as s}from"./zIndexSlice-B7Uh_EIc.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DAFnyDXF.js";import{X as d}from"./XAxis-BtWUisAL.js";import{Y as y}from"./YAxis-CIS-qWGH.js";import{L as u}from"./Legend-DdoOymBP.js";import{L as h}from"./Line-D7FobzKI.js";import{T as g}from"./Tooltip-BtbiL0ro.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-cwasEPMt.js";import"./resolveDefaultProps-DwTns6YD.js";import"./get-DkFe6FfX.js";import"./axisSelectors-uhIQ_39r.js";import"./redux-toolkit.esm-sjOeN9is.js";import"./index-DYXoLPHN.js";import"./index-B66D_5or.js";import"./polarAxisSelectors-IybXEZQC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B09jsPts.js";import"./index-BMNF2pWm.js";import"./renderedTicksSlice-Duypr1AS.js";import"./index-D2pEAzhN.js";import"./fillDefinitions-Cr71Dm32.js";import"./CartesianChart-DrLeWgue.js";import"./chartDataContext-N4UxNLTm.js";import"./CategoricalChart-Zx9hFTAE.js";import"./CartesianAxis-BeFn1Grq.js";import"./tags-1ets24TJ.js";import"./Layer-C1t-S7A0.js";import"./Text-CKDLHote.js";import"./ZIndexLayer-vVjd5Ptq.js";import"./Label-CjdgoBcW.js";import"./types-wog1L1fg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-iUXvTv2R.js";import"./symbol-DfSfVohS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-4D7sIGy3.js";import"./Curve-CE5VBBJA.js";import"./step-Cd4sha7f.js";import"./useAnimationId-BvZfdk81.js";import"./dataEntryStyles-CHxcndBe.js";import"./ActivePoints-D78s5kNe.js";import"./Dot-BRq1e-cA.js";import"./activeStyles-D_og-WYr.js";import"./ErrorBarContext-BcUJrbT2.js";import"./SetGraphicalItem-CmKBPneD.js";import"./ActiveShapeUtils-CFTyBRgx.js";import"./useEffectiveDataKey-Dypqm_ZX.js";import"./Cross-Jxuje2B2.js";import"./Rectangle-CyiTewCK.js";import"./util-Dxo8gN5i.js";import"./Sector-CdfrGB5s.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
