import{r as p,R as t}from"./iframe-BQQ7LNjA.js";import{L as m}from"./LineChart-ECbLa5i-.js";import{R as s}from"./zIndexSlice-CueNK9fB.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BfpCXs67.js";import{X as d}from"./XAxis-BIMytAqG.js";import{Y as y}from"./YAxis-_I0SbhRc.js";import{L as u}from"./Legend-DF239mcy.js";import{L as h}from"./Line-BERINlfW.js";import{T as g}from"./Tooltip-4encbFa6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DLyxZj-Y.js";import"./resolveDefaultProps-BnlUmQ4I.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BleP32No.js";import"./redux-toolkit.esm-B1tPIn1-.js";import"./index-6h_j41Pu.js";import"./index-D9uz8lPP.js";import"./polarAxisSelectors-BMWQkbg0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bz5vaEY2.js";import"./index-Duoc_xYS.js";import"./renderedTicksSlice-BFpzEVQb.js";import"./index-DHx9KkVz.js";import"./fillDefinitions-ROnTBAQw.js";import"./CartesianChart-BGeV8UIH.js";import"./chartDataContext-CpnXRca9.js";import"./CategoricalChart-BqOqzNwJ.js";import"./CartesianAxis-CGi_YZVb.js";import"./tags-1ets24TJ.js";import"./Layer-Ddu8IsEk.js";import"./Text-DY78xTpT.js";import"./ZIndexLayer-sQT3Y6f5.js";import"./Label-Dn_-aLpZ.js";import"./types-JVo7rChH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B3M6LaMv.js";import"./symbol-CguISrem.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Dd36C3fF.js";import"./Curve-BqNW9VNU.js";import"./step-DhOQsWDE.js";import"./useAnimationId-C-AyJ6kT.js";import"./dataEntryStyles-Dxzvhhll.js";import"./ActivePoints-Ds_-1KIm.js";import"./Dot-JgmMvYk8.js";import"./activeStyles-yrPlThZi.js";import"./ErrorBarContext-Blo8AB6b.js";import"./SetGraphicalItem-hieNMezS.js";import"./ActiveShapeUtils-kCWf-9Tb.js";import"./useEffectiveDataKey-VojwkpE5.js";import"./Cross-DFuQvMuw.js";import"./Rectangle-BE6pZ-O9.js";import"./util-Dxo8gN5i.js";import"./Sector-dUYtgRxI.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
