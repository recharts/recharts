import{r as p,R as t}from"./iframe-BgDnY-4U.js";import{L as n}from"./LineChart-CjZEaCIV.js";import{R as s}from"./zIndexSlice-CNsB_bQ2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Ce1E_OWl.js";import{X as d}from"./XAxis-vdbyRxt7.js";import{Y as y}from"./YAxis-CzvmV4u_.js";import{L as u}from"./Legend-CSKnVSCR.js";import{L as h}from"./Line-C9Zmx_up.js";import{T as g}from"./Tooltip-B-20lGqi.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-r32EpNI5.js";import"./resolveDefaultProps-Bt_rqRNe.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CiBQHqH8.js";import"./redux-toolkit.esm-DSTn5yfj.js";import"./index-BFblmrJA.js";import"./index-dTGWfDUg.js";import"./polarAxisSelectors-Dgvd0dNr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B0S4dPM4.js";import"./index-y4Ce3nEj.js";import"./renderedTicksSlice-CChtkaNs.js";import"./index-DjowfuhF.js";import"./fillDefinitions-CqJfMZvl.js";import"./CartesianChart-CIyMvx6g.js";import"./chartDataContext-BRD_E9V8.js";import"./CategoricalChart-C9ZTB9uw.js";import"./CartesianAxis-Da0r4sSG.js";import"./tags-1ets24TJ.js";import"./Layer-Cj0A-cyg.js";import"./Text-B7azt9FA.js";import"./ZIndexLayer-CAwjoRZG.js";import"./Label-BXw6EKy4.js";import"./types-CeR6UTdP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BrPUXjhl.js";import"./symbol-CIUdBiAE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BwY0ZgYu.js";import"./step-BU7VNdpq.js";import"./zoomAnimationRegistry-BnHfTbqA.js";import"./useAnimationId-DB0L03wD.js";import"./dataEntryStyles-U993qWWt.js";import"./ActivePoints-Y03UFPrP.js";import"./Dot-DkcVRHFF.js";import"./activeStyles-J62vMZ_Z.js";import"./ErrorBarContext-D0ka25g1.js";import"./SetGraphicalItem-eJ-0L7eC.js";import"./useIsDotOffScreen-BsbrqgCu.js";import"./ActiveShapeUtils-DMOAQp0g.js";import"./useEffectiveDataKey-BQeHO61N.js";import"./Cross-DQ4eoSst.js";import"./Rectangle-Dn-gR98H.js";import"./util-Dxo8gN5i.js";import"./Sector-C2OqElE-.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
