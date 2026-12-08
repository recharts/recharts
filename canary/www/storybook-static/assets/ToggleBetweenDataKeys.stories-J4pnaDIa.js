import{r as p,R as t}from"./iframe-raGBzh-L.js";import{L as n}from"./LineChart-Cd3s6-4j.js";import{R as s}from"./zIndexSlice-C0oaDPL-.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CtZtJ5mg.js";import{X as d}from"./XAxis-BZFED1oo.js";import{Y as y}from"./YAxis-DfkVrK7k.js";import{L as u}from"./Legend-2_i7uxzj.js";import{L as h}from"./Line-CFrvKqRb.js";import{T as g}from"./Tooltip-CpiN5JVd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BfN99Ne3.js";import"./resolveDefaultProps-CVI0auT5.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgwfZSvj.js";import"./redux-toolkit.esm-DJTslpoD.js";import"./index-C1uzBziJ.js";import"./index-DggPupuN.js";import"./polarAxisSelectors-CIUYHwbg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-S8zE0voS.js";import"./index-Dd6bDk-r.js";import"./index-DIbkuxWc.js";import"./renderedTicksSlice-BZWDYysB.js";import"./index-C6A7vynH.js";import"./fillDefinitions-C3F18-Zf.js";import"./CartesianChart-N4ReBtJN.js";import"./chartDataContext-CAtQJpk9.js";import"./CategoricalChart-B6XOMJ4S.js";import"./CartesianAxis-0gY6JpUI.js";import"./Layer-B6WQLcpY.js";import"./Text-DBKGdk38.js";import"./ZIndexLayer-BIVVcqlG.js";import"./Label-DVeepFzi.js";import"./types-H3-f9occ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D7kgcaqk.js";import"./symbol-C0j4LRFR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-2gi9EDjI.js";import"./uniqBy-DENVXMl1.js";import"./iteratee-t89SGzvU.js";import"./isArguments-Mejp5OHE.js";import"./getRadiusAndStrokeWidthFromDot-Bnb579Vd.js";import"./Curve-5UjMjcEZ.js";import"./step-B4sZsFry.js";import"./useZoomAwareAnimation-DmMoi4P3.js";import"./useAnimationId-CTAeaSkg.js";import"./dataEntryStyles-pRq4IkFK.js";import"./ActivePoints-BFSefFwb.js";import"./Dot-C2hWz1hi.js";import"./activeStyles-BQ2lf2EC.js";import"./ErrorBarContext-BskVPR9k.js";import"./SetGraphicalItem-ClJdS_Wd.js";import"./ActiveShapeUtils-DjHGBWEG.js";import"./useEffectiveDataKey-CXEZsUzz.js";import"./Cross-B9PgMH1a.js";import"./Rectangle-CpwWo2Br.js";import"./util-Dxo8gN5i.js";import"./Sector-AhVUNzAw.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
