import{r as p,R as t}from"./iframe-z-N5FoTh.js";import{L as n}from"./LineChart-bDn16NiT.js";import{R as s}from"./zIndexSlice-C01ufXbS.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DBzugypR.js";import{X as d}from"./XAxis-Cq2fogIG.js";import{Y as y}from"./YAxis-DIyuiFSD.js";import{L as u}from"./Legend-CQ7hsfs7.js";import{L as h}from"./Line-B0uOfhsk.js";import{T as g}from"./Tooltip-Lh_Q1jAC.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BMOsw3sA.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bcy7yY99.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./viewport-CJxG_eJ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./getTicks-Cl8N3B9a.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./Layer-CIpNfUEi.js";import"./Label-D0imgaHU.js";import"./types-Cj_bNAEi.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CsUGq8km.js";import"./step-COIDW1W6.js";import"./useAnimationId-C5dYQlM4.js";import"./dataEntryStyles-BzgRpWJx.js";import"./ActivePoints-cNW3_IiF.js";import"./Dot-DQTzBgg2.js";import"./activeStyles-B6VM__F-.js";import"./ErrorBarContext-DysfarXS.js";import"./SetGraphicalItem-DlkcxE41.js";import"./useIsDotOffScreen-CdUbKNc-.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./Cross-DqbSLPQH.js";import"./Rectangle-BP1uudaI.js";import"./util-Dxo8gN5i.js";import"./Sector-CFtkBxMq.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
