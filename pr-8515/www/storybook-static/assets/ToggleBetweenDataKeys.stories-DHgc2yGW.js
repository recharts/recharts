import{r as p,R as t}from"./iframe-CdZ8CV-1.js";import{L as n}from"./LineChart-i2-M5SPf.js";import{R as s}from"./zIndexSlice-CmU-HCBm.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BI-ctQKi.js";import{X as d}from"./XAxis-CMAQFSQP.js";import{Y as y}from"./YAxis-DELNaYCY.js";import{L as u}from"./Legend-Cz1q-ssJ.js";import{L as h}from"./Line-BribrwLl.js";import{T as g}from"./Tooltip-1UlDhE8o.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-aIYCwNIW.js";import"./resolveDefaultProps-Ckv2l1Q3.js";import"./get-cmkoey9f.js";import"./axisSelectors-DTOzoqSU.js";import"./redux-toolkit.esm-BY-Tpmmx.js";import"./index-FJYY8UYc.js";import"./index-bcAh3pS8.js";import"./polarAxisSelectors-DgO8ktTG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DvoF5pG8.js";import"./index-DdwGlbUX.js";import"./index-Cu9M65AJ.js";import"./renderedTicksSlice-C6SUCZcL.js";import"./index-lHU2o6tX.js";import"./fillDefinitions-OJOasU9E.js";import"./CartesianChart-Bp2-8j-C.js";import"./chartDataContext-Yk6e8o3j.js";import"./CategoricalChart-DMwZcj__.js";import"./CartesianAxis-BseI0RSa.js";import"./Layer-DQqaVzQd.js";import"./Text-5l9rETpk.js";import"./ZIndexLayer-D7zg8SQR.js";import"./Label-DmODux2E.js";import"./types-DF7mwfYe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CkXvxekU.js";import"./symbol-Bts4F2in.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B5BiFT12.js";import"./uniqBy-x0sbMDWy.js";import"./iteratee-SSAnV2oG.js";import"./isArguments-D1a28D0b.js";import"./getRadiusAndStrokeWidthFromDot-D73o34m8.js";import"./Curve-BO7MhYVv.js";import"./step-DvUvfffo.js";import"./useZoomAwareAnimation-CyDcwoc3.js";import"./useAnimationId-DcLOdUvl.js";import"./dataEntryStyles-B0PEN8yC.js";import"./ActivePoints-BSRua6vz.js";import"./Dot-Cchmzqu5.js";import"./activeStyles-izdLFOTW.js";import"./ErrorBarContext-Bw0V28-i.js";import"./SetGraphicalItem-B2fCsXus.js";import"./ActiveShapeUtils-8hNIQrT8.js";import"./useEffectiveDataKey-C5e5Tmid.js";import"./Cross-JwF7OZvd.js";import"./Rectangle-DyOUmFUa.js";import"./util-Dxo8gN5i.js";import"./Sector-DnO7v2ME.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
